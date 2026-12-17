import { useEffect, useState } from 'react';
import { INITIAL_BOOKS } from './data/booksData';
import { Book, Chapter } from './types/book';
import { BookshelfView } from './components/BookshelfView';
import { BookOverviewView } from './components/BookOverviewView';
import { StudyWorkspaceView } from './components/StudyWorkspaceView';
import {
  PdfCropStudioModal,
  StudioSavePayload,
  buildStudioChapterOrUpdate,
} from './components/PdfCropStudioModal';
import { OfflineIndicator } from './components/PWAInstallButton';

const STORAGE_BOOKS_KEY = 'digital_book_studio_books_v1';
const STORAGE_DONE_Q_KEY = 'digital_book_studio_done_q_v1';
const STORAGE_DONE_CH_KEY = 'digital_book_studio_done_ch_v1';
const STORAGE_THEME_KEY = 'digital_book_studio_theme_v1';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function mergeChapterList(existing: Chapter[], incoming: Chapter[]): Chapter[] {
  const result = [...existing];
  for (const ch of incoming) {
    const idx = result.findIndex(
      (item) => item.id === ch.id || (ch.number && item.number === ch.number)
    );
    if (idx >= 0) {
      result[idx] = ch;
    } else {
      result.push(ch);
    }
  }
  return result.sort((a, b) => a.number - b.number);
}

/**
 * Ensures built-in books (like SKC Physics Crush with all 11 complete chapters)
 * always stay upgraded in localStorage while preserving custom user books & chapters.
 */
function hydrateStoredBooks(): Book[] {
  const stored = loadStoredJson<Book[] | null>(STORAGE_BOOKS_KEY, null);
  if (!stored || !Array.isArray(stored) || stored.length === 0) {
    return INITIAL_BOOKS;
  }

  const builtInIds = new Set(INITIAL_BOOKS.map((b) => b.id));
  const upgradedBuiltIns = INITIAL_BOOKS.map((baseBook) => {
    const prevBook = stored.find((b) => b.id === baseBook.id);
    if (!prevBook) return baseBook;

    const baseChIds = new Set(baseBook.chapters.map((c) => c.id));
    const extraCustomChapters = (prevBook.chapters || []).filter((c) => !baseChIds.has(c.id));
    return {
      ...baseBook,
      chapters: [...baseBook.chapters, ...extraCustomChapters].sort((a, b) => a.number - b.number),
    };
  });

  const userAddedBooks = stored.filter((b) => !builtInIds.has(b.id) && b.id !== 'skc-physics-11-part2');
  return [...upgradedBuiltIns, ...userAddedBooks];
}

export default function App() {
  const [books, setBooks] = useState<Book[]>(hydrateStoredBooks);
  const [completedQuestions, setCompletedQuestions] = useState<Record<string, boolean>>(() =>
    loadStoredJson<Record<string, boolean>>(STORAGE_DONE_Q_KEY, {})
  );
  const [completedChapters, setCompletedChapters] = useState<Record<string, boolean>>(() =>
    loadStoredJson<Record<string, boolean>>(STORAGE_DONE_CH_KEY, {})
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);

  const [cropStudioOpen, setCropStudioOpen] = useState(false);
  const [cropStudioDefaults, setCropStudioDefaults] = useState<{
    bookId?: string;
    chapterId?: string;
  }>({});

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem(STORAGE_THEME_KEY, theme);
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BOOKS_KEY, JSON.stringify(books));
    } catch {
      // Ignore quota errors if very large custom JSON imported
    }
  }, [books]);

  useEffect(() => {
    localStorage.setItem(STORAGE_DONE_Q_KEY, JSON.stringify(completedQuestions));
  }, [completedQuestions]);

  useEffect(() => {
    localStorage.setItem(STORAGE_DONE_CH_KEY, JSON.stringify(completedChapters));
  }, [completedChapters]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleOpenCropStudio = (bookId?: string, chapterId?: string) => {
    setCropStudioDefaults({
      bookId: bookId || selectedBookId || books[0]?.id,
      chapterId: chapterId || selectedChapterId || undefined,
    });
    setCropStudioOpen(true);
  };

  const handleSaveStudioCrop = (payload: StudioSavePayload) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === payload.bookId
          ? {
              ...book,
              chapters: buildStudioChapterOrUpdate(book.chapters, payload),
            }
          : book
      )
    );
  };

  const handleAddBook = (newBook: Book) => {
    setBooks((prev) => {
      const idx = prev.findIndex((b) => b.id === newBook.id);
      if (idx >= 0) {
        const copy = [...prev];
        copy[idx] = newBook;
        return copy;
      }
      return [...prev, newBook];
    });
  };

  const handleMergeChapters = (targetBookId: string, incomingChapters: Chapter[]) => {
    setBooks((prev) =>
      prev.map((book) =>
        book.id === targetBookId
          ? { ...book, chapters: mergeChapterList(book.chapters, incomingChapters) }
          : book
      )
    );
  };

  const handleResetLibrary = () => {
    setBooks(INITIAL_BOOKS);
    localStorage.removeItem(STORAGE_BOOKS_KEY);
  };

  const activeBook = books.find((b) => b.id === selectedBookId) ?? null;
  const activeChapter =
    activeBook?.chapters.find((ch) => ch.id === selectedChapterId) ?? null;

  const handleToggleQuestionDone = (qNo: number) => {
    if (!activeBook || !activeChapter) return;
    const key = `${activeBook.id}::${activeChapter.id}::${qNo}`;
    setCompletedQuestions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleChapterComplete = (chapterId: string) => {
    if (!activeBook) return;
    const key = `${activeBook.id}::${chapterId}`;
    setCompletedChapters((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      {activeBook && activeChapter ? (
        <StudyWorkspaceView
          book={activeBook}
          chapter={activeChapter}
          completedQuestions={completedQuestions}
          theme={theme}
          onToggleTheme={toggleTheme}
          onBack={() => {
            setSelectedChapterId(null);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onToggleQuestionDone={handleToggleQuestionDone}
          onOpenCropStudio={handleOpenCropStudio}
        />
      ) : activeBook ? (
        <BookOverviewView
          book={activeBook}
          completedQuestions={completedQuestions}
          completedChapters={completedChapters}
          theme={theme}
          onToggleTheme={toggleTheme}
          onBack={() => {
            setSelectedBookId(null);
            setSelectedChapterId(null);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onSelectChapter={(chId) => {
            setSelectedChapterId(chId);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onToggleChapterComplete={handleToggleChapterComplete}
          onOpenCropStudio={handleOpenCropStudio}
        />
      ) : (
        <BookshelfView
          books={books}
          completedQuestions={completedQuestions}
          completedChapters={completedChapters}
          theme={theme}
          onToggleTheme={toggleTheme}
          onSelectBook={(bookId) => {
            setSelectedBookId(bookId);
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          onAddBook={handleAddBook}
          onMergeChapters={handleMergeChapters}
          onResetLibrary={handleResetLibrary}
          onOpenCropStudio={handleOpenCropStudio}
        />
      )}

      <PdfCropStudioModal
        isOpen={cropStudioOpen}
        books={books}
        initialBookId={cropStudioDefaults.bookId}
        initialChapterId={cropStudioDefaults.chapterId}
        onClose={() => setCropStudioOpen(false)}
        onSaveItem={handleSaveStudioCrop}
      />

      <OfflineIndicator />
    </>
  );
}
