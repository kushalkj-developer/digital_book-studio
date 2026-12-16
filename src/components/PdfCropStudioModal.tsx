import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Upload,
  Crop,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  RotateCcw,
} from 'lucide-react';
import {
  Book,
  Chapter,
  DiagramKind,
  DiagramRef,
  ImportantPointItem,
  MnemonicItem,
  NoteSection,
  QuestionItem,
} from '../types/book';
import { pdfEngine, PdfLoadStatus } from '../utils/pdfEngine';

export type StudioTargetType = 'question' | 'mnemonic' | 'dabba' | 'note';

export interface StudioSavePayload {
  bookId: string;
  chapterId: string;
  newChapterTitle?: string;
  targetType: StudioTargetType;
  title: string;
  bodyText: string;
  extraText: string; // answer/mapping/category
  tagOrCategory: string;
  diagram: DiagramRef;
}

interface PdfCropStudioModalProps {
  isOpen: boolean;
  books: Book[];
  initialBookId?: string;
  initialChapterId?: string;
  onClose: () => void;
  onSaveItem: (payload: StudioSavePayload) => void;
}

const DEFAULT_BOX: [number, number, number, number] = [120, 80, 480, 920];

export const PdfCropStudioModal: React.FC<PdfCropStudioModalProps> = ({
  isOpen,
  books,
  initialBookId,
  initialChapterId,
  onClose,
  onSaveItem,
}) => {
  const pageCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const previewCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const pdfFileInputRef = useRef<HTMLInputElement | null>(null);

  const [pdfStatus, setPdfStatus] = useState<PdfLoadStatus>(pdfEngine.getStatus());
  const [selectedBookId, setSelectedBookId] = useState<string>(initialBookId || books[0]?.id || '');
  const [selectedChapterId, setSelectedChapterId] = useState<string>(initialChapterId || '');
  const [creatingNewChapter, setCreatingNewChapter] = useState(false);
  const [newChapterTitle, setNewChapterTitle] = useState('');

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageJumpInput, setPageJumpInput] = useState<string>('1');
  const [pageRendering, setPageRendering] = useState<boolean>(false);

  // Normalized crop box [ymin, xmin, ymax, xmax] in 0..1000
  const [cropBox, setCropBox] = useState<[number, number, number, number]>(DEFAULT_BOX);
  const [dragStart, setDragStart] = useState<{ x: number; y: number } | null>(null);
  const [dragCurrent, setDragCurrent] = useState<{ x: number; y: number } | null>(null);

  // Studio item form
  const [targetType, setTargetType] = useState<StudioTargetType>('question');
  const [title, setTitle] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [extraText, setExtraText] = useState('');
  const [tagOrCategory, setTagOrCategory] = useState('Q.');
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    return pdfEngine.subscribe(setPdfStatus);
  }, []);

  // Sync defaults when modal opens
  useEffect(() => {
    if (!isOpen) return;
    const bId = initialBookId && books.some((b) => b.id === initialBookId) ? initialBookId : books[0]?.id || '';
    setSelectedBookId(bId);
    const targetBook = books.find((b) => b.id === bId);
    const chId =
      initialChapterId && targetBook?.chapters.some((c) => c.id === initialChapterId)
        ? initialChapterId
        : targetBook?.chapters[0]?.id || '';
    setSelectedChapterId(chId);
    setCreatingNewChapter(!chId);
    setFeedback(null);

    const ch = targetBook?.chapters.find((c) => c.id === chId);
    const startPage = ch?.pdfPageStart || 1;
    setCurrentPage(startPage);
    setPageJumpInput(String(startPage));

    if (targetBook?.pdfAssetKey || targetBook?.bundledPdfUrl || targetBook?.bundledPdfManifestUrl) {
      pdfEngine.ensureBookPdf(
        targetBook.pdfAssetKey || targetBook.id,
        targetBook.bundledPdfUrl,
        `${targetBook.title}.pdf`,
        targetBook.bundledPdfManifestUrl
      );
    }
  }, [isOpen, initialBookId, initialChapterId, books]);

  const activeBook = books.find((b) => b.id === selectedBookId) ?? books[0];

  // Ensure chapter stays valid when book dropdown changes
  useEffect(() => {
    if (!activeBook) return;
    if (!activeBook.chapters.some((c) => c.id === selectedChapterId)) {
      const firstId = activeBook.chapters[0]?.id || '';
      setSelectedChapterId(firstId);
      setCreatingNewChapter(activeBook.chapters.length === 0);
    }
  }, [activeBook, selectedChapterId]);

  // Adjust default tag/category when targetType switches
  useEffect(() => {
    if (targetType === 'question') setTagOrCategory('Q.');
    else if (targetType === 'dabba') setTagOrCategory('Kaam Ka Dabba');
    else if (targetType === 'note') setTagOrCategory('JEE Main & Adv');
    else setTagOrCategory('Trick');
  }, [targetType]);

  // Render full PDF page onto interactive canvas
  useEffect(() => {
    if (!isOpen || !pdfStatus.loaded || !pageCanvasRef.current) return;
    const clamped = Math.max(1, Math.min(currentPage, pdfStatus.numPages || 1));
    if (clamped !== currentPage) {
      setCurrentPage(clamped);
      setPageJumpInput(String(clamped));
      return;
    }

    let cancelled = false;
    setPageRendering(true);
    pdfEngine
      .drawFullPageToCanvas(pageCanvasRef.current, clamped, 1.5)
      .then(() => {
        if (!cancelled) setPageRendering(false);
      })
      .catch(() => {
        if (!cancelled) setPageRendering(false);
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen, pdfStatus.loaded, pdfStatus.assetKey, pdfStatus.numPages, currentPage]);

  // Render cropped preview whenever page or cropBox settles
  useEffect(() => {
    if (!isOpen || !pdfStatus.loaded || !previewCanvasRef.current) return;
    const pageNum = Math.max(1, Math.min(currentPage, pdfStatus.numPages || 1));
    pdfEngine
      .drawCropToCanvas(previewCanvasRef.current, pageNum, cropBox, true)
      .catch(() => {});
  }, [isOpen, pdfStatus.loaded, pdfStatus.assetKey, pdfStatus.numPages, currentPage, cropBox]);

  if (!isOpen) return null;

  const getNormalizedPoint = (e: React.PointerEvent<HTMLCanvasElement>): { x: number; y: number } => {
    const canvas = pageCanvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const nx = Math.round(Math.max(0, Math.min(1000, ((e.clientX - rect.left) / rect.width) * 1000)));
    const ny = Math.round(Math.max(0, Math.min(1000, ((e.clientY - rect.top) / rect.height) * 1000)));
    return { x: nx, y: ny };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!pdfStatus.loaded) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getNormalizedPoint(e);
    setDragStart(pt);
    setDragCurrent(pt);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!dragStart) return;
    setDragCurrent(getNormalizedPoint(e));
  };

  const handlePointerUp = () => {
    if (!dragStart || !dragCurrent) {
      setDragStart(null);
      setDragCurrent(null);
      return;
    }
    const xmin = Math.min(dragStart.x, dragCurrent.x);
    const xmax = Math.max(dragStart.x, dragCurrent.x);
    const ymin = Math.min(dragStart.y, dragCurrent.y);
    const ymax = Math.max(dragStart.y, dragCurrent.y);

    if (xmax - xmin >= 25 && ymax - ymin >= 25) {
      setCropBox([ymin, xmin, ymax, xmax]);
    }
    setDragStart(null);
    setDragCurrent(null);
  };

  const activeRect =
    dragStart && dragCurrent
      ? [
          Math.min(dragStart.y, dragCurrent.y),
          Math.min(dragStart.x, dragCurrent.x),
          Math.max(dragStart.y, dragCurrent.y),
          Math.max(dragStart.x, dragCurrent.x),
        ]
      : cropBox;

  const handlePdfUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const key = activeBook?.pdfAssetKey || activeBook?.id || `studio-pdf-${Date.now()}`;
    const pages = await pdfEngine.loadFromFile(file, key);
    if (pages > 0) {
      setCurrentPage(1);
      setPageJumpInput('1');
      setFeedback({ type: 'success', text: `Loaded "${file.name}" (${pages} pages) & cached offline.` });
    }
    e.target.value = '';
  };

  const goToPage = (p: number) => {
    const maxP = pdfStatus.numPages || 1;
    const next = Math.max(1, Math.min(maxP, p));
    setCurrentPage(next);
    setPageJumpInput(String(next));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);

    if (!activeBook) {
      setFeedback({ type: 'error', text: 'Create or select a book first.' });
      return;
    }
    if (!pdfStatus.loaded) {
      setFeedback({ type: 'error', text: 'Load or upload a PDF first to capture a screenshot crop.' });
      return;
    }
    if (creatingNewChapter && !newChapterTitle.trim()) {
      setFeedback({ type: 'error', text: 'Enter a title for the new chapter.' });
      return;
    }
    if (!title.trim() && !bodyText.trim()) {
      setFeedback({ type: 'error', text: 'Enter a title/caption or text before saving.' });
      return;
    }

    const kind: DiagramKind =
      targetType === 'question'
        ? 'question'
        : targetType === 'mnemonic'
        ? 'meme'
        : targetType === 'dabba'
        ? 'dabba'
        : 'theory';

    const cleanTitle = title.trim() || `Cropped ${kind} (PDF p. ${currentPage})`;

    onSaveItem({
      bookId: activeBook.id,
      chapterId: creatingNewChapter ? `ch-custom-${Date.now()}` : selectedChapterId,
      newChapterTitle: creatingNewChapter ? newChapterTitle.trim() : undefined,
      targetType,
      title: cleanTitle,
      bodyText: bodyText.trim() || `<p>${cleanTitle}</p>`,
      extraText: extraText.trim(),
      tagOrCategory,
      diagram: {
        caption: `${cleanTitle} (PDF p. ${currentPage})`,
        page: currentPage,
        kind,
        box: cropBox,
      },
    });

    setTitle('');
    setBodyText('');
    setExtraText('');
    setNewChapterTitle('');
    setCreatingNewChapter(false);
    setFeedback({
      type: 'success',
      text: `Saved crop to "${activeBook.title}"! Switch to the chapter tab to view it.`,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-6xl max-h-[94vh] overflow-y-auto rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-stone-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-blue-700 text-white flex items-center justify-center shrink-0">
              <Crop className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-base sm:text-lg font-bold text-stone-900 dark:text-slate-100 truncate">
                Visual PDF Crop Studio
              </h2>
              <p className="text-[11px] text-stone-500 dark:text-slate-400 truncate">
                Drag any question, graph, #SKC meme, or note box directly from a PDF into your studio shelf
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-stone-500 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
            aria-label="Close Crop Studio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* LEFT: Interactive Page Viewer & Drag-Crop Canvas */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-950/60 p-2.5">
              <div className="flex items-center gap-2">
                <input
                  ref={pdfFileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handlePdfUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => pdfFileInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-800 text-white text-xs font-semibold cursor-pointer min-h-[36px]"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{pdfStatus.loaded ? 'Upload Another PDF' : 'Upload PDF'}</span>
                </button>
                {pdfStatus.loaded && (
                  <span className="text-[11px] text-stone-600 dark:text-slate-300 truncate max-w-[160px] sm:max-w-[220px]">
                    {pdfStatus.fileName}
                  </span>
                )}
              </div>

              {pdfStatus.loaded && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage - 1)}
                    disabled={currentPage <= 1}
                    className="p-1.5 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-40 cursor-pointer"
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const n = parseInt(pageJumpInput, 10);
                      if (!Number.isNaN(n)) goToPage(n);
                    }}
                    className="flex items-center gap-1 text-xs"
                  >
                    <input
                      type="number"
                      min={1}
                      max={pdfStatus.numPages}
                      value={pageJumpInput}
                      onChange={(e) => setPageJumpInput(e.target.value)}
                      className="w-14 px-2 py-1 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-center font-mono-math text-xs"
                    />
                    <span className="text-stone-500 dark:text-slate-400 font-mono-math">
                      / {pdfStatus.numPages}
                    </span>
                  </form>
                  <button
                    type="button"
                    onClick={() => goToPage(currentPage + 1)}
                    disabled={currentPage >= pdfStatus.numPages}
                    className="p-1.5 rounded-lg border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 disabled:opacity-40 cursor-pointer"
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Interactive Canvas Stage */}
            <div className="relative rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-100 dark:bg-slate-950 p-2 sm:p-3 flex items-center justify-center min-h-[380px]">
              {pdfStatus.loaded ? (
                <div className="relative inline-block max-w-full select-none">
                  <canvas
                    ref={pageCanvasRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    className="max-w-full max-h-[62vh] w-auto h-auto rounded-md shadow-sm bg-white cursor-crosshair touch-none block"
                  />
                  {/* Drag Selection Overlay */}
                  <div
                    className="pointer-events-none absolute border-2 border-blue-600 bg-blue-500/15 shadow-[0_0_0_9999px_rgba(15,23,42,0.18)]"
                    style={{
                      top: `${activeRect[0] / 10}%`,
                      left: `${activeRect[1] / 10}%`,
                      height: `${(activeRect[2] - activeRect[0]) / 10}%`,
                      width: `${(activeRect[3] - activeRect[1]) / 10}%`,
                    }}
                  />
                  {pageRendering && (
                    <div className="absolute inset-0 bg-white/60 dark:bg-slate-900/60 flex items-center justify-center text-xs font-medium">
                      Rendering PDF page {currentPage}...
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center p-8 max-w-sm space-y-2">
                  <Sparkles className="w-7 h-7 text-blue-600 dark:text-blue-400 mx-auto" />
                  <p className="font-display font-bold text-stone-800 dark:text-slate-100">
                    {pdfStatus.loading ? 'Loading & caching PDF...' : 'Upload or select a book PDF'}
                  </p>
                  <p className="text-xs text-stone-500 dark:text-slate-400">
                    Upload any Physics, Chemistry, or Maths PDF (saved locally in IndexedDB), then click and drag on any page to crop diagrams and memes.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-stone-500 dark:text-slate-400 font-mono-math">
              <span>
                Crop box [ymin, xmin, ymax, xmax]: [{cropBox.join(', ')}]
              </span>
              <button
                type="button"
                onClick={() => setCropBox(DEFAULT_BOX)}
                className="inline-flex items-center gap-1 text-blue-700 dark:text-blue-400 hover:underline cursor-pointer font-sans"
              >
                <RotateCcw className="w-3 h-3" />
                Reset box
              </button>
            </div>
          </div>

          {/* RIGHT: Live Crop Preview & Save Destination Form */}
          <form onSubmit={handleSave} className="lg:col-span-5 space-y-4">
            <div className="rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50/70 dark:bg-slate-950/60 p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 dark:text-slate-400 mb-2">
                Live High-DPI Crop Preview
              </p>
              <div className="flex items-center justify-center bg-white dark:bg-slate-900 rounded-lg border border-stone-100 dark:border-slate-800 p-2 min-h-[120px]">
                {pdfStatus.loaded ? (
                  <canvas
                    ref={previewCanvasRef}
                    className="max-w-full max-h-44 w-auto h-auto rounded"
                  />
                ) : (
                  <span className="text-xs text-stone-400">Preview appears once PDF is loaded</span>
                )}
              </div>
            </div>

            {/* Destination Book & Chapter */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1">
                  Target Book
                </label>
                <select
                  value={selectedBookId}
                  onChange={(e) => setSelectedBookId(e.target.value)}
                  className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-stone-900 dark:text-slate-100"
                >
                  {books.map((b) => (
                    <option key={b.id} value={b.id}>
                      {b.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-stone-700 dark:text-slate-300">
                    Chapter
                  </label>
                  <button
                    type="button"
                    onClick={() => setCreatingNewChapter((v) => !v)}
                    className="text-[11px] font-medium text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                  >
                    {creatingNewChapter && (activeBook?.chapters.length ?? 0) > 0
                      ? 'Pick existing'
                      : '+ New chapter'}
                  </button>
                </div>

                {creatingNewChapter ? (
                  <input
                    type="text"
                    value={newChapterTitle}
                    onChange={(e) => setNewChapterTitle(e.target.value)}
                    placeholder="e.g., Chemical Bonding"
                    className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-stone-900 dark:text-slate-100"
                  />
                ) : (
                  <select
                    value={selectedChapterId}
                    onChange={(e) => setSelectedChapterId(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-stone-900 dark:text-slate-100"
                  >
                    {activeBook?.chapters.map((ch) => (
                      <option key={ch.id} value={ch.id}>
                        Ch {ch.number}: {ch.title}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>

            {/* Target Item Type */}
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1.5">
                Save Into Tab
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                {(
                  [
                    { id: 'question', label: 'Question' },
                    { id: 'mnemonic', label: 'SKC / Trick' },
                    { id: 'dabba', label: 'Dabba / Graph' },
                    { id: 'note', label: 'Theory Note' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTargetType(item.id)}
                    className={`py-2 px-2 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                      targetType === item.id
                        ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                        : 'border-stone-200 dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:bg-stone-50 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1">
                  Title / Figure Caption
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Aldol Condensation Graph / Q.14"
                  className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-stone-900 dark:text-slate-100"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1">
                  {targetType === 'question' ? 'Tag' : targetType === 'dabba' ? 'Category' : 'Label'}
                </label>
                {targetType === 'question' ? (
                  <select
                    value={tagOrCategory}
                    onChange={(e) => setTagOrCategory(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-xs"
                  >
                    <option value="Q.">Q.</option>
                    <option value="SSSQ">SSSQ</option>
                    <option value="Circuit">Circuit</option>
                    <option value="Homework">Homework</option>
                    <option value="Irodov">Irodov</option>
                  </select>
                ) : targetType === 'dabba' ? (
                  <select
                    value={tagOrCategory}
                    onChange={(e) => setTagOrCategory(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-xs"
                  >
                    <option value="Kaam Ka Dabba">Kaam Ka Dabba</option>
                    <option value="Graph">Graph</option>
                    <option value="Formula">Formula</option>
                    <option value="Trap">Trap</option>
                    <option value="Syllabus">Syllabus</option>
                  </select>
                ) : (
                  <input
                    type="text"
                    value={tagOrCategory}
                    onChange={(e) => setTagOrCategory(e.target.value)}
                    className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-2.5 py-2 text-xs"
                  />
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1">
                {targetType === 'question'
                  ? 'Question Text (supports \\(...\\) LaTeX)'
                  : targetType === 'mnemonic'
                  ? 'Hinglish Trick / Meme Transcription'
                  : 'Notes / Key Points'}
              </label>
              <textarea
                rows={3}
                value={bodyText}
                onChange={(e) => setBodyText(e.target.value)}
                placeholder="Write concise question, trick, or formula text..."
                className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 p-2.5 text-xs text-stone-900 dark:text-slate-100"
              />
            </div>

            {(targetType === 'question' || targetType === 'mnemonic') && (
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1">
                  {targetType === 'question'
                    ? 'Final Answer'
                    : 'Concept / When to Apply'}
                </label>
                <input
                  type="text"
                  value={extraText}
                  onChange={(e) => setExtraText(e.target.value)}
                  placeholder={
                    targetType === 'question'
                      ? 'e.g., 4.5 A or Option (B)'
                      : 'e.g., Use whenever symmetry holds across AB'
                  }
                  className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-stone-900 dark:text-slate-100"
                />
              </div>
            )}

            {feedback && (
              <div
                className={`flex items-start gap-2 rounded-xl p-3 text-xs ${
                  feedback.type === 'error'
                    ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900'
                    : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900'
                }`}
              >
                {feedback.type === 'error' ? (
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-medium text-stone-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Done
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white shadow-sm cursor-pointer min-h-[42px]"
              >
                <Crop className="w-4 h-4" />
                <span>Save Crop to Studio</span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export function buildStudioChapterOrUpdate(
  existingChapters: Chapter[],
  payload: StudioSavePayload
): Chapter[] {
  const { diagram, targetType, title, bodyText, extraText, tagOrCategory } = payload;

  const appendToChapter = (ch: Chapter): Chapter => {
    if (targetType === 'question') {
      const nextNo = ch.questions.reduce((max, q) => Math.max(max, q.qNo), 0) + 1;
      const newQ: QuestionItem = {
        qNo: nextNo,
        tag: tagOrCategory || 'Q.',
        questionHtml: bodyText.startsWith('<') ? bodyText : `<p>${bodyText}</p>`,
        diagram,
        answer: extraText || 'See cropped figure / self-practice',
        solutionHtml: `<p>${extraText ? `Answer: ${extraText}` : 'Added via Visual PDF Crop Studio.'}</p>`,
      };
      return { ...ch, questions: [...ch.questions, newQ] };
    }

    if (targetType === 'mnemonic') {
      const newM: MnemonicItem = {
        title,
        trick: bodyText.replace(/<[^>]+>/g, ''),
        mapping: extraText || 'Added via Visual PDF Crop Studio.',
        pageRef: diagram.page,
        memeDiagram: diagram,
      };
      return { ...ch, mnemonics: [...ch.mnemonics, newM] };
    }

    if (targetType === 'dabba') {
      const cat = (
        ['Kaam Ka Dabba', 'Formula', 'Graph', 'Trap', 'Syllabus'].includes(tagOrCategory)
          ? tagOrCategory
          : 'Kaam Ka Dabba'
      ) as ImportantPointItem['category'];
      const newImp: ImportantPointItem = {
        title,
        category: cat,
        detailHtml: bodyText.startsWith('<') ? bodyText : `<p>${bodyText}</p>`,
        diagram,
      };
      return { ...ch, importantPoints: [...ch.importantPoints, newImp] };
    }

    const newNote: NoteSection = {
      heading: title,
      syllabusTag: tagOrCategory || 'JEE Main & Adv',
      contentHtml: bodyText.startsWith('<') ? bodyText : `<p>${bodyText}</p>`,
      diagrams: [diagram],
    };
    return { ...ch, notes: [...ch.notes, newNote] };
  };

  const existingIdx = existingChapters.findIndex((c) => c.id === payload.chapterId);
  if (existingIdx >= 0) {
    return existingChapters.map((c, idx) => (idx === existingIdx ? appendToChapter(c) : c));
  }

  const nextNum = existingChapters.reduce((m, c) => Math.max(m, c.number), 0) + 1;
  const fresh: Chapter = appendToChapter({
    id: payload.chapterId,
    number: nextNum,
    title: payload.newChapterTitle || `Chapter ${nextNum}`,
    pdfPageStart: diagram.page,
    notes: [],
    questions: [],
    mnemonics: [],
    importantPoints: [],
  });
  return [...existingChapters, fresh];
}
