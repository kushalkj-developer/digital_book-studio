import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  FileUp,
  BookCheck,
  Sun,
  Moon,
  ChevronRight,
  FileText,
  CheckCircle2,
  Circle,
  Sparkles,
  Trash2,
  Crop,
} from 'lucide-react';
import { Book } from '../types/book';
import { pdfEngine, PdfLoadStatus } from '../utils/pdfEngine';
import { PWAInstallButton } from './PWAInstallButton';

interface BookOverviewViewProps {
  book: Book;
  completedQuestions: Record<string, boolean>;
  completedChapters: Record<string, boolean>;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onBack: () => void;
  onSelectChapter: (chapterId: string) => void;
  onToggleChapterComplete: (chapterId: string) => void;
  onOpenCropStudio: (bookId?: string, chapterId?: string) => void;
}

export const BookOverviewView: React.FC<BookOverviewViewProps> = ({
  book,
  completedQuestions,
  completedChapters,
  theme,
  onToggleTheme,
  onBack,
  onSelectChapter,
  onToggleChapterComplete,
  onOpenCropStudio,
}) => {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [pdfStatus, setPdfStatus] = useState<PdfLoadStatus>(pdfEngine.getStatus());

  const assetKey = book.pdfAssetKey || book.id;

  useEffect(() => {
    const unsub = pdfEngine.subscribe(setPdfStatus);
    pdfEngine.ensureBookPdf(
      assetKey,
      book.bundledPdfUrl,
      `${book.title}.pdf`,
      book.bundledPdfManifestUrl
    );
    return unsub;
  }, [assetKey, book.bundledPdfUrl, book.bundledPdfManifestUrl, book.title]);

  const handleLocalPdfChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await pdfEngine.loadFromFile(file, assetKey);
    e.target.value = '';
  };

  const handleRetryBundledPdf = async () => {
    if (!book.bundledPdfUrl && !book.bundledPdfManifestUrl) return;
    await pdfEngine.loadFromUrl(
      book.bundledPdfUrl || '',
      `${book.title}.pdf`,
      assetKey,
      book.bundledPdfManifestUrl
    );
  };

  return (
    <div className="min-h-screen notebook-paper-bg view-enter">
      {/* Compact Sticky Header */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 dark:border-slate-800/80 bg-[#fbf9f5]/92 dark:bg-[#0e131b]/92 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium text-stone-700 dark:text-slate-200 hover:bg-stone-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Bookshelf</span>
          </button>

          <div className="min-w-0 text-center hidden sm:block">
            <p className="font-display font-semibold text-sm text-stone-900 dark:text-slate-100 truncate">
              {book.title}
            </p>
            <p className="text-[11px] text-stone-500 dark:text-slate-400 truncate">
              {book.author} · {book.chapters.length} Chapters
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-7 sm:py-10">
        {/* Book Summary & Hybrid PDF Diagram Linker */}
        <section className="dog-ear-card rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <p className="text-xs font-semibold text-blue-700 dark:text-blue-400 mb-1">
                {book.subject} · {book.chapters.length} Chapters
                {book.totalPages ? ` · ${book.totalPages} Pages` : ''}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-stone-900 dark:text-slate-50">
                {book.title}
              </h1>
              <p className="mt-1 text-sm text-stone-600 dark:text-slate-300">
                {book.author}
                {book.subtitle ? ` — ${book.subtitle}` : ''}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <input
                ref={fileInputRef}
                type="file"
                accept="application/pdf,.pdf"
                onChange={handleLocalPdfChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => onOpenCropStudio(book.id, book.chapters[0]?.id)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white shadow-sm transition-colors cursor-pointer min-h-[44px]"
              >
                <Crop className="w-4 h-4" />
                <span>Open Crop Studio</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={pdfStatus.loading}
                className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-700 disabled:opacity-60 transition-colors cursor-pointer min-h-[44px]"
              >
                <FileUp className="w-4 h-4" />
                <span>
                  {pdfStatus.loading
                    ? 'Linking PDF...'
                    : pdfStatus.loaded
                    ? 'Change PDF'
                    : 'Link Local PDF'}
                </span>
              </button>

              {book.bundledPdfUrl && !pdfStatus.loaded && !pdfStatus.loading && (
                <button
                  type="button"
                  onClick={handleRetryBundledPdf}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-700 transition-colors cursor-pointer min-h-[44px]"
                >
                  <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Load Bundled PDF</span>
                </button>
              )}
            </div>
          </div>

          {/* Loading Progress Banner */}
          {pdfStatus.loading && (
            <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800 flex items-center gap-2 text-xs text-blue-700 dark:text-blue-300 font-medium">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>{pdfStatus.loadProgress || 'Caching textbook PDF offline...'}</span>
            </div>
          )}

          {/* Linked PDF Banner */}
          {pdfStatus.loaded && (
            <div className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-300 font-medium">
                <BookCheck className="w-4 h-4 shrink-0" />
                <span>
                  PDF Auto-Linked{pdfStatus.cachedOffline ? ' (Offline IndexedDB)' : ''}:{' '}
                  <strong>{pdfStatus.fileName}</strong> · {pdfStatus.numPages} pages
                </span>
              </div>
              <button
                type="button"
                onClick={() => pdfEngine.clear(true)}
                className="inline-flex items-center gap-1 text-stone-500 hover:text-red-600 dark:text-slate-400 dark:hover:text-red-400 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear Cached PDF</span>
              </button>
            </div>
          )}

          {pdfStatus.error && (
            <p className="mt-3 text-xs text-red-600 dark:text-red-400">
              {pdfStatus.error} — inline vector fallback diagrams remain active offline.
            </p>
          )}
        </section>

        {/* Chapter Index Grid */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg sm:text-xl font-bold text-stone-900 dark:text-slate-100">
            Chapter Index
          </h2>
          <span className="text-xs text-stone-500 dark:text-slate-400">
            Select a chapter to open Notes, Questions, #SKC Tricks & Kaam Ka Dabba
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {book.chapters.map((ch) => {
            const chapterDone = Boolean(completedChapters[`${book.id}::${ch.id}`]);
            const qDoneCount = ch.questions.filter(
              (q) => completedQuestions[`${book.id}::${ch.id}::${q.qNo}`]
            ).length;

            return (
              <div
                key={ch.id}
                className="dog-ear-card group rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900 hover:border-blue-400 dark:hover:border-blue-600 transition-all shadow-xs hover:shadow-md flex flex-col justify-between p-5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-9 h-9 rounded-xl text-white font-mono-math font-bold text-sm flex items-center justify-center shrink-0"
                        style={{ backgroundColor: book.accentColor || '#1d4ed8' }}
                      >
                        {ch.number}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-stone-900 dark:text-slate-50 leading-snug">
                          {ch.title}
                        </h3>
                        <p className="text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                          {ch.bookPageRange ? `${ch.bookPageRange} · ` : ''}
                          {ch.notes.length} Topics · {ch.questions.length} Qs · {ch.mnemonics.length} #SKC
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleChapterComplete(ch.id);
                      }}
                      className="p-2 -mr-1 -mt-1 rounded-lg text-stone-400 hover:text-emerald-600 dark:hover:text-emerald-400 cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
                      aria-label={chapterDone ? 'Mark chapter incomplete' : 'Mark chapter complete'}
                      title={chapterDone ? 'Completed' : 'Mark complete'}
                    >
                      {chapterDone ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {ch.questions.length > 0 && (
                    <div className="mt-4">
                      <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-slate-400 mb-1">
                        <span>Practice progress</span>
                        <span className="font-mono-math">
                          {qDoneCount}/{ch.questions.length} done
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                          style={{
                            width: `${Math.round((qDoneCount / ch.questions.length) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectChapter(ch.id)}
                  className="mt-4 pt-3 border-t border-stone-100 dark:border-slate-800 w-full flex items-center justify-between text-xs sm:text-sm font-semibold text-blue-700 dark:text-blue-400 group-hover:text-blue-800 dark:group-hover:text-blue-300 cursor-pointer min-h-[40px]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <FileText className="w-4 h-4" />
                    Open Study Workspace
                  </span>
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
};
