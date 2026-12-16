import React, { useRef, useState } from 'react';
import {
  BookOpen,
  Plus,
  Sun,
  Moon,
  Upload,
  Download,
  X,
  CheckCircle2,
  AlertCircle,
  FileJson,
  Sparkles,
  Crop,
  FlaskConical,
  Sigma,
  Atom,
  FileUp,
} from 'lucide-react';
import { Book, Chapter, SubjectCategory } from '../types/book';
import { pdfEngine } from '../utils/pdfEngine';
import { PWAInstallButton } from './PWAInstallButton';

interface BookshelfViewProps {
  books: Book[];
  completedQuestions: Record<string, boolean>;
  completedChapters: Record<string, boolean>;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onSelectBook: (bookId: string) => void;
  onAddBook: (newBook: Book) => void;
  onMergeChapters: (targetBookId: string, chapters: Chapter[]) => void;
  onResetLibrary: () => void;
  onOpenCropStudio: (bookId?: string, chapterId?: string) => void;
}

const SUBJECT_TABS: Array<'All' | SubjectCategory> = ['All', 'Physics', 'Chemistry', 'Mathematics'];

const SUBJECT_ACCENT: Record<SubjectCategory, string> = {
  Physics: '#1d4ed8',
  Chemistry: '#0f766e',
  Mathematics: '#7c3aed',
};

function resolveSubjectCategory(book: Book): SubjectCategory {
  if (book.subjectCategory) return book.subjectCategory;
  const s = `${book.subject} ${book.title}`.toLowerCase();
  if (s.includes('chem')) return 'Chemistry';
  if (s.includes('math')) return 'Mathematics';
  return 'Physics';
}

const SAMPLE_CHAPTER_TEMPLATE = {
  id: 'ch-custom-sample',
  number: 1,
  title: 'Custom Chapter Notes & Questions',
  bookPageRange: 'pp. 1–20',
  pdfPageStart: 1,
  notes: [
    {
      heading: '1. Core Concept',
      syllabusTag: 'JEE Main & Adv',
      contentHtml: '<p>Key formula or reaction summary: \\(E = h\\nu\\)</p>',
    },
  ],
  questions: [
    {
      qNo: 1,
      tag: 'Q.',
      questionHtml: '<p>Sample numerical or conceptual practice problem.</p>',
      answer: '42',
      solutionHtml: '<p>Step-by-step derivation leading to 42.</p>',
    },
  ],
  mnemonics: [
    {
      title: 'Quick Memory Trick',
      trick: 'Short Hinglish memory hook for fast recall in JEE.',
      mapping: 'When and how to apply this shortcut in exam problems.',
      pageRef: 1,
    },
  ],
  importantPoints: [
    {
      title: 'High-Yield Formula / Trap',
      category: 'Formula',
      detailHtml: '<p>Important edge-case reminder.</p>',
    },
  ],
};

const SAMPLE_BOOK_TEMPLATE = {
  id: 'chemistry-organic-12',
  title: 'Organic Chemistry Master Notes',
  author: 'Custom Studio Book',
  subjectCategory: 'Chemistry',
  subject: 'Chemistry · JEE / NEET',
  accentColor: '#0f766e',
  subtitle: 'Mechanisms, Named Reactions & Reagent Tables',
  chapters: [SAMPLE_CHAPTER_TEMPLATE],
};

export const BookshelfView: React.FC<BookshelfViewProps> = ({
  books,
  completedQuestions,
  completedChapters,
  theme,
  onToggleTheme,
  onSelectBook,
  onAddBook,
  onMergeChapters,
  onResetLibrary,
  onOpenCropStudio,
}) => {
  const [openingBookId, setOpeningBookId] = useState<string | null>(null);
  const [activeSubject, setActiveSubject] = useState<'All' | SubjectCategory>('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [importMode, setImportMode] = useState<'create' | 'chapter' | 'book'>('create');
  const [targetBookId, setTargetBookId] = useState<string>(books[0]?.id ?? '');
  const [jsonText, setJsonText] = useState('');
  const [statusMsg, setStatusMsg] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  // Quick New Book Studio form states
  const [newSubjectCat, setNewSubjectCat] = useState<SubjectCategory>('Chemistry');
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newPdfFile, setNewPdfFile] = useState<File | null>(null);
  const [openCropAfterCreate, setOpenCropAfterCreate] = useState(true);

  const jsonFileInputRef = useRef<HTMLInputElement | null>(null);
  const pdfAttachInputRef = useRef<HTMLInputElement | null>(null);

  const openCreateBookModal = (presetSubject: SubjectCategory, mode: 'create' | 'book' | 'chapter' = 'create') => {
    setImportMode(mode);
    setNewSubjectCat(presetSubject);
    setNewTitle('');
    setNewAuthor('');
    setNewSubtitle('');
    setNewPdfFile(null);
    setStatusMsg(null);
    setTargetBookId(books[0]?.id ?? '');
    setModalOpen(true);
  };

  const handleBookClick = (bookId: string) => {
    setOpeningBookId(bookId);
    window.setTimeout(() => {
      setOpeningBookId(null);
      onSelectBook(bookId);
    }, 260);
  };

  const getBookStats = (book: Book) => {
    let totalQ = 0;
    let doneQ = 0;
    let doneCh = 0;

    for (const ch of book.chapters) {
      totalQ += ch.questions.length;
      if (completedChapters[`${book.id}::${ch.id}`]) doneCh += 1;
      for (const q of ch.questions) {
        if (completedQuestions[`${book.id}::${ch.id}::${q.qNo}`]) doneQ += 1;
      }
    }

    const totalItems = totalQ > 0 ? totalQ : Math.max(1, book.chapters.length);
    const doneItems = totalQ > 0 ? doneQ : doneCh;
    const progress = totalQ === 0 && doneCh === 0 ? 0 : Math.round((doneItems / totalItems) * 100);
    return { totalQ, doneQ, doneCh, progress };
  };

  const handleJsonFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    setJsonText(text);
    setStatusMsg(null);
    e.target.value = '';
  };

  const handleCreatePdfBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);

    if (!newTitle.trim()) {
      setStatusMsg({ type: 'error', text: 'Please enter a book title.' });
      return;
    }

    const id = `${newSubjectCat.toLowerCase()}-${Date.now()}`;
    let pageCount = 0;
    if (newPdfFile) {
      pageCount = await pdfEngine.loadFromFile(newPdfFile, id);
    }

    const createdBook: Book = {
      id,
      title: newTitle.trim(),
      author: newAuthor.trim() || `${newSubjectCat} Faculty Notes`,
      subjectCategory: newSubjectCat,
      subject: `${newSubjectCat} · JEE / NEET`,
      accentColor: SUBJECT_ACCENT[newSubjectCat],
      subtitle: newSubtitle.trim() || 'Interactive Theory, Cropped PDF Questions & Formula Cards',
      totalPages: pageCount || undefined,
      pdfAssetKey: id,
      chapters: [
        {
          id: 'ch-1',
          number: 1,
          title: 'Chapter 1 (Starter)',
          pdfPageStart: 1,
          notes: [],
          questions: [],
          mnemonics: [],
          importantPoints: [],
        },
      ],
    };

    onAddBook(createdBook);
    setModalOpen(false);
    if (newPdfFile && openCropAfterCreate) {
      onOpenCropStudio(createdBook.id, 'ch-1');
    }
  };

  const handleJsonImportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatusMsg(null);
    if (!jsonText.trim()) {
      setStatusMsg({ type: 'error', text: 'Paste JSON data or load a .json file first.' });
      return;
    }

    try {
      const parsed = JSON.parse(jsonText);

      if (importMode === 'book') {
        if (!parsed || typeof parsed !== 'object' || !parsed.title || !Array.isArray(parsed.chapters)) {
          setStatusMsg({
            type: 'error',
            text: 'Book JSON must include "title", "author", "subject", and a "chapters" array.',
          });
          return;
        }
        const inferredCat: SubjectCategory = parsed.subjectCategory
          ? parsed.subjectCategory
          : String(parsed.subject || '').toLowerCase().includes('chem')
          ? 'Chemistry'
          : String(parsed.subject || '').toLowerCase().includes('math')
          ? 'Mathematics'
          : 'Physics';

        const newBook: Book = {
          id: parsed.id || `book-${Date.now()}`,
          title: String(parsed.title),
          author: String(parsed.author || 'Custom Author'),
          subjectCategory: inferredCat,
          subject: String(parsed.subject || `${inferredCat} · JEE`),
          accentColor: String(parsed.accentColor || SUBJECT_ACCENT[inferredCat]),
          subtitle: parsed.subtitle ? String(parsed.subtitle) : undefined,
          totalPages: parsed.totalPages ? Number(parsed.totalPages) : undefined,
          pdfAssetKey: parsed.pdfAssetKey || parsed.id || `book-${Date.now()}`,
          chapters: parsed.chapters,
        };
        onAddBook(newBook);
        setStatusMsg({ type: 'success', text: `Added "${newBook.title}" to your shelf!` });
        setJsonText('');
        window.setTimeout(() => setModalOpen(false), 650);
      } else {
        const chaptersArray: Chapter[] = Array.isArray(parsed) ? parsed : [parsed];
        if (
          chaptersArray.length === 0 ||
          !chaptersArray.every(
            (ch) =>
              ch &&
              typeof ch.title === 'string' &&
              Array.isArray(ch.notes) &&
              Array.isArray(ch.questions)
          )
        ) {
          setStatusMsg({
            type: 'error',
            text: 'Chapter JSON must include "title", "notes" array, and "questions" array.',
          });
          return;
        }
        const destinationId = targetBookId || books[0]?.id;
        if (!destinationId) {
          setStatusMsg({ type: 'error', text: 'Select a target book first.' });
          return;
        }
        onMergeChapters(destinationId, chaptersArray);
        setStatusMsg({
          type: 'success',
          text: `Merged ${chaptersArray.length} chapter(s) cleanly!`,
        });
        setJsonText('');
        window.setTimeout(() => setModalOpen(false), 650);
      }
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: err instanceof Error ? `Invalid JSON: ${err.message}` : 'Invalid JSON syntax.',
      });
    }
  };

  const handleExportAll = () => {
    const blob = new Blob([JSON.stringify(books, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'jee-digital-book-studio-library.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const visibleBooks = books.filter((b) =>
    activeSubject === 'All' ? true : resolveSubjectCategory(b) === activeSubject
  );
  const hasChemistry = books.some((b) => resolveSubjectCategory(b) === 'Chemistry');
  const hasMaths = books.some((b) => resolveSubjectCategory(b) === 'Mathematics');

  return (
    <div className="min-h-screen notebook-paper-bg view-enter">
      {/* Studio Top Bar */}
      <header className="sticky top-0 z-30 border-b border-stone-200/80 dark:border-slate-800/80 bg-[#fbf9f5]/92 dark:bg-[#0e131b]/92 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-blue-700 text-white flex items-center justify-center shadow-sm shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="font-display text-base sm:text-xl font-bold text-stone-900 dark:text-slate-100 truncate">
                JEE Digital Book Studio
              </h1>
              <p className="text-xs text-stone-500 dark:text-slate-400 truncate">
                Physics · Chemistry · Mathematics · {books.length} {books.length === 1 ? 'Book' : 'Books'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <PWAInstallButton compact />

            <button
              type="button"
              onClick={() => onOpenCropStudio(books[0]?.id)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-800 dark:text-slate-100 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[44px]"
              title="Open Visual PDF Crop Studio"
            >
              <Crop className="w-4 h-4 text-blue-700 dark:text-blue-400" />
              <span className="hidden sm:inline">Crop Studio</span>
            </button>

            <button
              type="button"
              onClick={handleExportAll}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[44px]"
              title="Backup studio JSON"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export</span>
            </button>

            <button
              type="button"
              onClick={() => openCreateBookModal(activeSubject === 'All' ? 'Chemistry' : activeSubject, 'create')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white shadow-sm transition-colors cursor-pointer min-h-[44px]"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden xs:inline sm:inline">Add Book / PDF</span>
              <span className="sm:hidden">Add</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label="Toggle theme"
              title={theme === 'dark' ? 'Switch to Warm Paper mode' : 'Switch to Midnight Slate Dark mode'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main 3D Shelf */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 dark:text-blue-400 mb-2">
              Multi-Subject Offline Revision Library
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-stone-900 dark:text-slate-50 leading-tight">
              Your complete JEE textbook, diagram & trick studio.
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-stone-600 dark:text-slate-400">
              Open Physics, Chemistry, or Maths books with live PDF screenshot cropping, separated theory vs solved problems, and #SKC memory cards.
            </p>
          </div>

          {/* Subject Shelf Filter */}
          <div
            role="tablist"
            aria-label="Subject shelf filter"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-stone-200/70 dark:bg-slate-900 border border-stone-200 dark:border-slate-800 shrink-0 self-start md:self-auto"
          >
            {SUBJECT_TABS.map((sub) => {
              const count =
                sub === 'All'
                  ? books.length
                  : books.filter((b) => resolveSubjectCategory(b) === sub).length;
              return (
                <button
                  key={sub}
                  type="button"
                  role="tab"
                  aria-selected={activeSubject === sub}
                  onClick={() => setActiveSubject(sub)}
                  className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer min-h-[38px] ${
                    activeSubject === sub
                      ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-xs'
                      : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
                  }`}
                >
                  {sub} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <section className="bookshelf-stage grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 pb-10 border-b-8 border-stone-300/70 dark:border-slate-800/80 rounded-b-sm">
          {visibleBooks.map((book) => {
            const { totalQ, doneQ, progress } = getBookStats(book);
            const isOpening = openingBookId === book.id;

            return (
              <div key={book.id} className="book-3d-wrapper flex flex-col">
                <button
                  type="button"
                  onClick={() => handleBookClick(book.id)}
                  className={`book-3d relative text-left w-full rounded-r-2xl rounded-l-md p-6 sm:p-7 border border-stone-200/80 dark:border-slate-700/80 bg-white dark:bg-slate-900 shadow-[12px_18px_36px_-14px_rgba(15,23,42,0.22)] dark:shadow-[12px_18px_36px_-14px_rgba(0,0,0,0.65)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-600 ${
                    isOpening ? 'book-3d-opening' : ''
                  }`}
                >
                  <div
                    className="absolute inset-y-0 left-0 w-3.5 rounded-l-md"
                    style={{ backgroundColor: book.accentColor || '#1d4ed8' }}
                  />
                  <div
                    className="ml-3 mb-4 h-1.5 w-14 rounded-full opacity-90"
                    style={{ backgroundColor: book.accentColor || '#1d4ed8' }}
                  />

                  <div className="ml-3">
                    <p className="text-xs font-medium text-stone-500 dark:text-slate-400 mb-1.5">
                      {book.subject} · {book.chapters.length} {book.chapters.length === 1 ? 'Chapter' : 'Chapters'}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-stone-900 dark:text-slate-50 leading-snug">
                      {book.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-stone-600 dark:text-slate-300">
                      {book.author}
                    </p>
                    {book.subtitle && (
                      <p className="mt-2.5 text-xs text-stone-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                        {book.subtitle}
                      </p>
                    )}

                    <div className="mt-6 pt-4 border-t border-stone-100 dark:border-slate-800">
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-medium text-stone-600 dark:text-slate-300">
                          {doneQ}/{totalQ} Questions solved
                        </span>
                        <span className="font-mono-math font-semibold text-blue-700 dark:text-blue-400">
                          {progress}%
                        </span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-stone-100 dark:bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${progress}%`,
                            backgroundColor: book.accentColor || '#1d4ed8',
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}

          {/* Starter Empty Shelf Card: Chemistry */}
          {(activeSubject === 'All' || activeSubject === 'Chemistry') && !hasChemistry && (
            <div className="min-h-[250px] rounded-2xl border-2 border-dashed border-teal-300/90 dark:border-teal-800/80 bg-teal-50/35 dark:bg-teal-950/15 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-teal-800 dark:text-teal-300 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950/80 flex items-center justify-center">
                    <FlaskConical className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">Chemistry Shelf</span>
                </div>
                <h3 className="font-display text-lg font-bold text-stone-900 dark:text-slate-100">
                  Add Physical, Organic or Inorganic PDF
                </h3>
                <p className="mt-1.5 text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                  Upload any Chemistry notes PDF into offline storage and crop reaction mechanisms, graphs & PYQs.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openCreateBookModal('Chemistry', 'create')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold cursor-pointer min-h-[40px]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create & Upload PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => openCreateBookModal('Chemistry', 'book')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-200 text-xs font-medium cursor-pointer min-h-[40px]"
                >
                  Import JSON
                </button>
              </div>
            </div>
          )}

          {/* Starter Empty Shelf Card: Mathematics */}
          {(activeSubject === 'All' || activeSubject === 'Mathematics') && !hasMaths && (
            <div className="min-h-[250px] rounded-2xl border-2 border-dashed border-violet-300/90 dark:border-violet-800/80 bg-violet-50/35 dark:bg-violet-950/15 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 text-violet-800 dark:text-violet-300 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-950/80 flex items-center justify-center">
                    <Sigma className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider">Mathematics Shelf</span>
                </div>
                <h3 className="font-display text-lg font-bold text-stone-900 dark:text-slate-100">
                  Add Calculus, Algebra or Coordinate PDF
                </h3>
                <p className="mt-1.5 text-xs text-stone-600 dark:text-slate-400 leading-relaxed">
                  Save formula handbooks, curve-sketching sheets, and solved JEE Maths problems with live PDF cropping.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => openCreateBookModal('Mathematics', 'create')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-violet-700 hover:bg-violet-800 text-white text-xs font-semibold cursor-pointer min-h-[40px]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Create & Upload PDF</span>
                </button>
                <button
                  type="button"
                  onClick={() => openCreateBookModal('Mathematics', 'book')}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-200 text-xs font-medium cursor-pointer min-h-[40px]"
                >
                  Import JSON
                </button>
              </div>
            </div>
          )}

          {/* General Add Another Book / Chapter Card */}
          <button
            type="button"
            onClick={() => openCreateBookModal(activeSubject === 'All' ? 'Physics' : activeSubject, 'create')}
            className="min-h-[250px] rounded-2xl border-2 border-dashed border-stone-300 dark:border-slate-700 hover:border-blue-500 dark:hover:border-blue-500 bg-white/50 dark:bg-slate-900/40 p-6 flex flex-col items-center justify-center text-center gap-3 transition-colors cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-2xl bg-stone-100 dark:bg-slate-800 group-hover:bg-blue-50 dark:group-hover:bg-blue-950/60 flex items-center justify-center text-stone-600 dark:text-slate-300 group-hover:text-blue-700 dark:group-hover:text-blue-400 transition-colors">
              <Atom className="w-6 h-6" />
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-stone-800 dark:text-slate-200">
                Add Another Book or Chapter
              </p>
              <p className="mt-1 text-xs text-stone-500 dark:text-slate-400 max-w-[230px]">
                Attach a local PDF to crop visually or import structured JSON chapters offline.
              </p>
            </div>
          </button>
        </section>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-stone-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
            All progress, cropped figures, and imported books are saved offline in IndexedDB & localStorage.
          </span>
          <button
            type="button"
            onClick={onResetLibrary}
            className="underline hover:text-stone-800 dark:hover:text-slate-200 cursor-pointer"
          >
            Restore default library
          </button>
        </div>
      </main>

      {/* Create Book / Import Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-stone-100 dark:border-slate-800">
              <div>
                <h3 className="font-display text-xl font-bold text-stone-900 dark:text-slate-100">
                  Add Book, PDF, or Chapter JSON
                </h3>
                <p className="text-xs text-stone-500 dark:text-slate-400 mt-0.5">
                  Build your JEE studio across Physics, Chemistry & Mathematics offline.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-2 rounded-lg text-stone-500 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Mode Switch */}
            <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-stone-100 dark:bg-slate-800 mt-4">
              <button
                type="button"
                onClick={() => {
                  setImportMode('create');
                  setStatusMsg(null);
                }}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  importMode === 'create'
                    ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-xs'
                    : 'text-stone-600 dark:text-slate-300'
                }`}
              >
                Create Book + PDF
              </button>
              <button
                type="button"
                onClick={() => {
                  setImportMode('chapter');
                  setStatusMsg(null);
                }}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  importMode === 'chapter'
                    ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-xs'
                    : 'text-stone-600 dark:text-slate-300'
                }`}
              >
                Merge Chapter JSON
              </button>
              <button
                type="button"
                onClick={() => {
                  setImportMode('book');
                  setStatusMsg(null);
                }}
                className={`py-2 px-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  importMode === 'book'
                    ? 'bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 shadow-xs'
                    : 'text-stone-600 dark:text-slate-300'
                }`}
              >
                Import Book JSON
              </button>
            </div>

            {importMode === 'create' ? (
              <form onSubmit={handleCreatePdfBook} className="mt-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1.5">
                    Subject Shelf
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['Physics', 'Chemistry', 'Mathematics'] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setNewSubjectCat(cat)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                          newSubjectCat === cat
                            ? 'border-blue-700 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                            : 'border-stone-200 dark:border-slate-700 text-stone-600 dark:text-slate-300'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1">
                      Book Title
                    </label>
                    <input
                      type="text"
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="e.g., Pankaj Sir Organic Chemistry"
                      className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-stone-900 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1">
                      Author / Faculty
                    </label>
                    <input
                      type="text"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      placeholder="e.g., Pankaj Sijariya Sir"
                      className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-stone-900 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1">
                    Subtitle / Notes
                  </label>
                  <input
                    type="text"
                    value={newSubtitle}
                    onChange={(e) => setNewSubtitle(e.target.value)}
                    placeholder="e.g., Named Reactions, GOC & Isomerism"
                    className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-stone-900 dark:text-slate-100"
                  />
                </div>

                <div className="rounded-xl border border-dashed border-stone-300 dark:border-slate-700 bg-stone-50/70 dark:bg-slate-950/60 p-4">
                  <input
                    ref={pdfAttachInputRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={(e) => setNewPdfFile(e.target.files?.[0] ?? null)}
                    className="hidden"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-stone-800 dark:text-slate-200">
                        Attach Book PDF (Optional, stored offline in IndexedDB)
                      </p>
                      <p className="text-[11px] text-stone-500 dark:text-slate-400 mt-0.5">
                        {newPdfFile
                          ? `Selected: ${newPdfFile.name}`
                          : 'Attach now to crop diagrams, questions & memes right away.'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => pdfAttachInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-semibold text-stone-700 dark:text-slate-200 cursor-pointer"
                    >
                      <FileUp className="w-3.5 h-3.5" />
                      <span>{newPdfFile ? 'Change PDF' : 'Select PDF'}</span>
                    </button>
                  </div>

                  {newPdfFile && (
                    <label className="mt-3 flex items-center gap-2 text-xs text-stone-700 dark:text-slate-300 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={openCropAfterCreate}
                        onChange={(e) => setOpenCropAfterCreate(e.target.checked)}
                        className="rounded border-stone-300"
                      />
                      <span>Open Visual PDF Crop Studio immediately after creating</span>
                    </label>
                  )}
                </div>

                {statusMsg && (
                  <div className="flex items-start gap-2 rounded-xl p-3 text-xs bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{statusMsg.text}</span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-stone-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white shadow-sm cursor-pointer"
                  >
                    Create Studio Book
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleJsonImportSubmit} className="mt-4 space-y-4">
                {importMode === 'chapter' && (
                  <div>
                    <label className="block text-xs font-semibold text-stone-700 dark:text-slate-300 mb-1.5">
                      Target Book
                    </label>
                    <select
                      value={targetBookId}
                      onChange={(e) => setTargetBookId(e.target.value)}
                      className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-sm text-stone-900 dark:text-slate-100"
                    >
                      {books.map((b) => (
                        <option key={b.id} value={b.id}>
                          {b.title} ({b.chapters.length} chapters)
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  <input
                    ref={jsonFileInputRef}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleJsonFileUpload}
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => jsonFileInputRef.current?.click()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-slate-700 text-xs font-medium text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload .json File</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const tpl = importMode === 'book' ? SAMPLE_BOOK_TEMPLATE : SAMPLE_CHAPTER_TEMPLATE;
                      setJsonText(JSON.stringify(tpl, null, 2));
                      setStatusMsg(null);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 dark:border-slate-700 text-xs font-medium text-blue-700 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 cursor-pointer"
                  >
                    <FileJson className="w-3.5 h-3.5" />
                    <span>Load Template</span>
                  </button>
                </div>

                <div>
                  <textarea
                    value={jsonText}
                    onChange={(e) => setJsonText(e.target.value)}
                    rows={9}
                    placeholder={
                      importMode === 'chapter'
                        ? '{ "id": "ch-custom", "number": 1, "title": "...", "notes": [...], "questions": [...], "mnemonics": [...], "importantPoints": [...] }'
                        : '{ "id": "chem-12", "title": "...", "author": "...", "subjectCategory": "Chemistry", "chapters": [...] }'
                    }
                    className="w-full rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-950 p-3 font-mono-math text-xs text-stone-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>

                {statusMsg && (
                  <div
                    className={`flex items-start gap-2 rounded-xl p-3 text-xs ${
                      statusMsg.type === 'error'
                        ? 'bg-red-50 dark:bg-red-950/50 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900'
                        : 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-900'
                    }`}
                  >
                    {statusMsg.type === 'error' ? (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>{statusMsg.text}</span>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-sm font-medium text-stone-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-700 hover:bg-blue-800 text-white shadow-sm cursor-pointer"
                  >
                    {importMode === 'book' ? 'Add Book to Shelf' : 'Merge Chapter(s)'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
