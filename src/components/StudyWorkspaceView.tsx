import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  HelpCircle,
  Lightbulb,
  Package,
  Search,
  Sun,
  Moon,
  EyeOff,
  Eye,
  ChevronDown,
  CheckCircle2,
  Circle,
  RotateCw,
  X,
  Crop,
} from 'lucide-react';
import { Book, Chapter, ImportantPointItem, QuestionItem } from '../types/book';
import { renderMathInHtml } from '../utils/mathRender';
import { pdfEngine } from '../utils/pdfEngine';
import { DiagramViewer } from './DiagramViewer';

type StudyTab = 'notes' | 'questions' | 'mnemonics' | 'imp';

interface StudyWorkspaceViewProps {
  book: Book;
  chapter: Chapter;
  completedQuestions: Record<string, boolean>;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onBack: () => void;
  onToggleQuestionDone: (qNo: number) => void;
  onOpenCropStudio: (bookId?: string, chapterId?: string) => void;
}

const isRemovedSyllabus = (tag?: string) => {
  if (!tag) return false;
  const lower = tag.toLowerCase();
  return lower.includes('removed') || lower.includes('not in jee');
};

export const StudyWorkspaceView: React.FC<StudyWorkspaceViewProps> = ({
  book,
  chapter,
  completedQuestions,
  theme,
  onToggleTheme,
  onBack,
  onToggleQuestionDone,
  onOpenCropStudio,
}) => {
  const [activeTab, setActiveTab] = useState<StudyTab>('notes');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [hideRemoved, setHideRemoved] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Expandable states
  const [openDerivations, setOpenDerivations] = useState<Record<number, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<number, boolean>>({});
  const [selectedMcq, setSelectedMcq] = useState<Record<number, number>>({});
  const [flippedTricks, setFlippedTricks] = useState<Record<number, boolean>>({});

  // Tab filters
  const [qTagFilter, setQTagFilter] = useState<string>('All');
  const [impCatFilter, setImpCatFilter] = useState<string>('All');

  useEffect(() => {
    pdfEngine.ensureBookPdf(
      book.pdfAssetKey || book.id,
      book.bundledPdfUrl,
      `${book.title}.pdf`,
      book.bundledPdfManifestUrl
    );
  }, [book.id, book.pdfAssetKey, book.bundledPdfUrl, book.bundledPdfManifestUrl, book.title]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const total = doc.scrollHeight - doc.clientHeight;
      if (total <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((window.scrollY / total) * 100)));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeTab, chapter.id]);

  // Subtle IntersectionObserver scroll reveal
  useEffect(() => {
    const els = Array.from(document.querySelectorAll('.scroll-reveal'));
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -24px 0px' }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeTab, chapter.id, qTagFilter, impCatFilter, searchQuery, hideRemoved]);

  const query = searchQuery.trim().toLowerCase();

  const filteredNotes = useMemo(() => {
    return chapter.notes.filter((sec) => {
      if (hideRemoved && isRemovedSyllabus(sec.syllabusTag)) return false;
      if (!query) return true;
      const hay = `${sec.heading} ${sec.syllabusTag} ${sec.contentHtml} ${sec.derivationHtml ?? ''}`.toLowerCase();
      return hay.includes(query);
    });
  }, [chapter.notes, hideRemoved, query]);

  const questionTags = useMemo(() => {
    const tags = new Set<string>(['All']);
    for (const q of chapter.questions) {
      tags.add(q.tag);
    }
    tags.add('Pending');
    tags.add('Done');
    return Array.from(tags);
  }, [chapter.questions]);

  const filteredQuestions = useMemo(() => {
    return chapter.questions.filter((q: QuestionItem) => {
      if (hideRemoved && isRemovedSyllabus(q.syllabusTag)) return false;
      const done = Boolean(completedQuestions[`${book.id}::${chapter.id}::${q.qNo}`]);
      if (qTagFilter === 'Pending' && done) return false;
      if (qTagFilter === 'Done' && !done) return false;
      if (qTagFilter !== 'All' && qTagFilter !== 'Pending' && qTagFilter !== 'Done' && q.tag !== qTagFilter) {
        return false;
      }
      if (!query) return true;
      const hay = `${q.tag} q${q.qNo} ${q.questionHtml} ${q.answer} ${q.solutionHtml}`.toLowerCase();
      return hay.includes(query);
    });
  }, [chapter.questions, chapter.id, book.id, completedQuestions, hideRemoved, qTagFilter, query]);

  const filteredMnemonics = useMemo(() => {
    return chapter.mnemonics.filter((m) => {
      if (!query) return true;
      return `${m.title} ${m.trick} ${m.mapping}`.toLowerCase().includes(query);
    });
  }, [chapter.mnemonics, query]);

  const filteredImpPoints = useMemo(() => {
    return chapter.importantPoints.filter((item: ImportantPointItem) => {
      if (hideRemoved && isRemovedSyllabus(item.syllabusTag)) return false;
      if (impCatFilter !== 'All' && item.category !== impCatFilter) return false;
      if (!query) return true;
      return `${item.title} ${item.category} ${item.detailHtml}`.toLowerCase().includes(query);
    });
  }, [chapter.importantPoints, hideRemoved, impCatFilter, query]);

  const qDoneCount = chapter.questions.filter(
    (q) => completedQuestions[`${book.id}::${chapter.id}::${q.qNo}`]
  ).length;

  return (
    <div className="min-h-screen notebook-paper-bg view-enter">
      {/* Compact Sticky Top Bar (<= 15% mobile height) */}
      <header className="sticky top-0 z-30 border-b border-stone-200/85 dark:border-slate-800/85 bg-[#fbf9f5]/95 dark:bg-[#0e131b]/95 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="p-2 rounded-xl text-stone-700 dark:text-slate-200 hover:bg-stone-200/60 dark:hover:bg-slate-800 transition-colors cursor-pointer min-h-[42px] min-w-[42px] flex items-center justify-center shrink-0"
              aria-label="Back to chapter index"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="min-w-0">
              <h1 className="font-display text-sm sm:text-base font-bold text-stone-900 dark:text-slate-100 truncate">
                Ch {chapter.number}: {chapter.title}
              </h1>
              <p className="text-[11px] text-stone-500 dark:text-slate-400 truncate">
                {book.title}
                {chapter.bookPageRange ? ` · ${chapter.bookPageRange}` : ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Desktop live search */}
            <div className="relative hidden md:block">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search notes, formulas, #SKC..."
                className="w-56 pl-8 pr-3 py-1.5 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs text-stone-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />
            </div>

            {/* Mobile search toggle */}
            <button
              type="button"
              onClick={() => setMobileSearchOpen((v) => !v)}
              className="md:hidden p-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-200 min-h-[40px] min-w-[40px] flex items-center justify-center cursor-pointer"
              aria-label="Search chapter"
            >
              {mobileSearchOpen ? <X className="w-4 h-4" /> : <Search className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => setHideRemoved((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-[11px] font-medium transition-colors cursor-pointer min-h-[40px] ${
                hideRemoved
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-700 dark:text-blue-300'
                  : 'border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-600 dark:text-slate-300'
              }`}
              title="Toggle topics marked Removed from Mains 2025"
            >
              {hideRemoved ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{hideRemoved ? 'Removed Hidden' : 'All Syllabus'}</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenCropStudio(book.id, chapter.id)}
              className="p-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-blue-700 dark:text-blue-400 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Open Visual PDF Crop Studio"
              title="Add crop from PDF into this chapter"
            >
              <Crop className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="p-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-stone-700 dark:text-slate-200 hover:bg-stone-100 dark:hover:bg-slate-800 cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Optional expandable mobile search row */}
        {mobileSearchOpen && (
          <div className="md:hidden px-3 pb-2.5">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search formulas, questions, #SKC tricks..."
              autoFocus
              className="w-full px-3 py-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm text-stone-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-600"
            />
          </div>
        )}

        {/* Thin reading progress bar along bottom edge of sticky header */}
        <div className="h-[3px] w-full bg-stone-200/60 dark:bg-slate-800/80">
          <div
            className="h-full bg-blue-600 dark:bg-blue-400 transition-[width] duration-150"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-3 sm:px-6 pt-5 pb-16">
        {/* Strictly Separated 4-Tab Bar */}
        <nav
          aria-label="Study workspace sections"
          className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 rounded-2xl bg-stone-200/65 dark:bg-slate-900/90 border border-stone-200 dark:border-slate-800 mb-6"
        >
          <button
            type="button"
            onClick={() => setActiveTab('notes')}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[44px] ${
              activeTab === 'notes'
                ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4 shrink-0" />
            <span>Notes ({filteredNotes.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('questions')}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[44px] ${
              activeTab === 'questions'
                ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-300 shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4 shrink-0" />
            <span>Questions ({filteredQuestions.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('mnemonics')}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[44px] ${
              activeTab === 'mnemonics'
                ? 'bg-white dark:bg-slate-800 text-rose-700 dark:text-rose-300 shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
            }`}
          >
            <Lightbulb className="w-4 h-4 shrink-0" />
            <span>#SKC Tricks ({filteredMnemonics.length})</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('imp')}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer min-h-[44px] ${
              activeTab === 'imp'
                ? 'bg-white dark:bg-slate-800 text-amber-700 dark:text-amber-300 shadow-xs'
                : 'text-stone-600 dark:text-slate-400 hover:text-stone-900 dark:hover:text-slate-200'
            }`}
          >
            <Package className="w-4 h-4 shrink-0" />
            <span>Kaam Ka Dabba ({filteredImpPoints.length})</span>
          </button>
        </nav>

        {/* TAB 1: NOTES (THEORY ONLY) */}
        {activeTab === 'notes' && (
          <div className="space-y-6">
            {filteredNotes.length === 0 ? (
              <EmptyState message="No theory sections match your current search or syllabus filter." />
            ) : (
              filteredNotes.map((sec, idx) => {
                const derivOpen = Boolean(openDerivations[idx]);
                const removed = isRemovedSyllabus(sec.syllabusTag);

                return (
                  <article
                    key={idx}
                    className="scroll-reveal dog-ear-card rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900 p-5 sm:p-7 shadow-xs"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2 pb-3 mb-4 border-b border-stone-100 dark:border-slate-800">
                      <h2 className="font-display text-lg sm:text-xl font-bold text-stone-900 dark:text-slate-50">
                        {sec.heading}
                      </h2>
                      <span
                        className={`text-xs font-medium ${
                          removed
                            ? 'px-2.5 py-0.5 rounded-full bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300'
                            : 'text-stone-500 dark:text-slate-400'
                        }`}
                      >
                        {sec.syllabusTag}
                      </span>
                    </div>

                    <div
                      className="prose prose-sm sm:prose-base max-w-none text-stone-800 dark:text-slate-200 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_p]:my-2.5"
                      dangerouslySetInnerHTML={{ __html: renderMathInHtml(sec.contentHtml) }}
                    />

                    {/* Standard Result / Comparison Tables */}
                    {sec.tables &&
                      sec.tables.map((tbl, tIdx) => (
                        <div
                          key={tIdx}
                          className="my-4 overflow-x-auto rounded-xl border border-stone-200 dark:border-slate-700"
                        >
                          <table className="w-full text-left text-xs sm:text-sm border-collapse">
                            <thead>
                              <tr className="bg-stone-100/90 dark:bg-slate-800/90 border-b border-stone-200 dark:border-slate-700">
                                {tbl.headers.map((h, hIdx) => (
                                  <th
                                    key={hIdx}
                                    className="px-3.5 py-2.5 font-semibold text-stone-900 dark:text-slate-100"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-stone-100 dark:divide-slate-800">
                              {tbl.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="hover:bg-stone-50/80 dark:hover:bg-slate-800/40 transition-colors"
                                >
                                  {row.map((cell, cIdx) => (
                                    <td
                                      key={cIdx}
                                      className="px-3.5 py-2.5 text-stone-700 dark:text-slate-200 align-top"
                                      dangerouslySetInnerHTML={{
                                        __html: renderMathInHtml(cell),
                                      }}
                                    />
                                  ))}
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ))}

                    {/* Hybrid Diagrams */}
                    {sec.diagrams && sec.diagrams.length > 0 && (
                      <div className="grid grid-cols-1 gap-3 mt-4">
                        {sec.diagrams.map((diag, dIdx) => (
                          <DiagramViewer key={dIdx} diagram={diag} />
                        ))}
                      </div>
                    )}

                    {/* Expandable 3D Paper-Fold Derivation */}
                    {sec.derivationHtml && (
                      <div className="mt-4 paper-fold-perspective">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenDerivations((prev) => ({ ...prev, [idx]: !prev[idx] }))
                          }
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50 dark:bg-slate-800/70 hover:bg-stone-100 dark:hover:bg-slate-800 text-xs sm:text-sm font-semibold text-stone-800 dark:text-slate-200 transition-colors cursor-pointer min-h-[42px]"
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              derivOpen ? 'rotate-180' : ''
                            }`}
                          />
                          <span>{derivOpen ? 'Fold Derivation' : 'Unfold Step-by-Step Derivation'}</span>
                        </button>

                        {derivOpen && (
                          <div
                            data-open={derivOpen}
                            className="paper-fold-panel mt-2.5 rounded-xl border border-blue-200/70 dark:border-blue-900/60 bg-blue-50/40 dark:bg-slate-950/60 p-4 text-sm text-stone-800 dark:text-slate-200 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_p]:my-2"
                            dangerouslySetInnerHTML={{
                              __html: renderMathInHtml(sec.derivationHtml),
                            }}
                          />
                        )}
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: CHAPTER QUESTIONS */}
        {activeTab === 'questions' && (
          <div className="space-y-5">
            {/* Interactive Question Tag Filter + Summary */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {questionTags.map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setQTagFilter(tag)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer min-h-[36px] ${
                      qTagFilter === tag
                        ? 'bg-blue-700 text-white shadow-xs'
                        : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
              <span className="text-xs font-mono-math text-stone-500 dark:text-slate-400">
                {qDoneCount}/{chapter.questions.length} Solved
              </span>
            </div>

            {filteredQuestions.length === 0 ? (
              <EmptyState message="No questions match this filter or search." />
            ) : (
              filteredQuestions.map((q) => {
                const isDone = Boolean(
                  completedQuestions[`${book.id}::${chapter.id}::${q.qNo}`]
                );
                const solOpen = Boolean(openSolutions[q.qNo]);
                const pickedOpt = selectedMcq[q.qNo];

                return (
                  <article
                    key={q.qNo}
                    className={`scroll-reveal dog-ear-card rounded-2xl border p-5 sm:p-6 shadow-xs transition-colors ${
                      isDone
                        ? 'border-emerald-300/80 dark:border-emerald-800/70 bg-emerald-50/20 dark:bg-slate-900'
                        : 'border-stone-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono-math text-xs font-bold px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-slate-800 text-stone-800 dark:text-slate-200">
                          Q.{q.qNo}
                        </span>
                        <span
                          className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                            q.tag === 'SSSQ'
                              ? 'bg-rose-100 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300'
                              : q.tag === 'Thanos' || q.tag === 'Irodov'
                              ? 'bg-purple-100 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300'
                              : q.tag === 'Homework'
                              ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                              : 'bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300'
                          }`}
                        >
                          {q.tag}
                        </span>
                        {q.syllabusTag && (
                          <span className="text-[11px] font-medium text-stone-500 dark:text-slate-400">
                            · {q.syllabusTag}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleQuestionDone(q.qNo)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer min-h-[38px] ${
                          isDone
                            ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                            : 'text-stone-500 dark:text-slate-400 hover:bg-stone-100 dark:hover:bg-slate-800'
                        }`}
                      >
                        {isDone ? (
                          <CheckCircle2 className="w-4 h-4" />
                        ) : (
                          <Circle className="w-4 h-4" />
                        )}
                        <span>{isDone ? 'Done' : 'Mark Done'}</span>
                      </button>
                    </div>

                    <div
                      className="text-sm sm:text-base text-stone-900 dark:text-slate-100 leading-relaxed [&_p]:my-1.5"
                      dangerouslySetInnerHTML={{ __html: renderMathInHtml(q.questionHtml) }}
                    />

                    {q.diagram && <DiagramViewer diagram={q.diagram} />}

                    {/* Optional Interactive MCQ Options */}
                    {q.options && q.options.length > 0 && (
                      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options.map((opt, oIdx) => {
                          const selected = pickedOpt === oIdx;
                          return (
                            <button
                              key={oIdx}
                              type="button"
                              onClick={() =>
                                setSelectedMcq((prev) => ({ ...prev, [q.qNo]: oIdx }))
                              }
                              className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition-colors cursor-pointer ${
                                selected
                                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 text-blue-800 dark:text-blue-200 font-semibold'
                                  : 'border-stone-200 dark:border-slate-700 hover:bg-stone-50 dark:hover:bg-slate-800 text-stone-700 dark:text-slate-200'
                              }`}
                            >
                              <span className="font-mono-math font-bold mr-2">
                                ({String.fromCharCode(65 + oIdx)})
                              </span>
                              <span
                                dangerouslySetInnerHTML={{ __html: renderMathInHtml(opt) }}
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* 3D Paper-Fold Solution & Final Answer Reveal */}
                    <div className="mt-4 paper-fold-perspective">
                      <button
                        type="button"
                        onClick={() =>
                          setOpenSolutions((prev) => ({ ...prev, [q.qNo]: !prev[q.qNo] }))
                        }
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-900 dark:bg-blue-700 hover:bg-stone-800 dark:hover:bg-blue-600 text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer min-h-[42px]"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            solOpen ? 'rotate-180' : ''
                          }`}
                        />
                        <span>{solOpen ? 'Hide Solution' : 'Reveal Answer & Step-by-Step Solution'}</span>
                      </button>

                      {solOpen && (
                        <div
                          data-open={solOpen}
                          className="paper-fold-panel mt-3 rounded-xl border border-stone-200 dark:border-slate-700 bg-stone-50/85 dark:bg-slate-950/75 p-4 space-y-3"
                        >
                          <div className="rounded-lg bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800/80 px-3.5 py-2.5">
                            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                              Final Answer
                            </p>
                            <p
                              className="font-mono-math text-sm font-semibold text-emerald-950 dark:text-emerald-100 mt-0.5"
                              dangerouslySetInnerHTML={{ __html: renderMathInHtml(q.answer) }}
                            />
                          </div>

                          <div
                            className="text-xs sm:text-sm text-stone-800 dark:text-slate-200 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_p]:my-1.5"
                            dangerouslySetInnerHTML={{
                              __html: renderMathInHtml(q.solutionHtml),
                            }}
                          />

                          {q.solutionDiagram && <DiagramViewer diagram={q.solutionDiagram} />}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })
            )}
          </div>
        )}

        {/* TAB 3: #SKC TRICKS & MNEMONICS */}
        {activeTab === 'mnemonics' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs sm:text-sm text-stone-600 dark:text-slate-400">
                Tap any #SKC Khopcha card to flip/unfold the Physics concept & when to apply it.
              </p>
              <button
                type="button"
                onClick={() => {
                  const allFlipped = filteredMnemonics.every((_, i) => flippedTricks[i]);
                  const next: Record<number, boolean> = {};
                  if (!allFlipped) {
                    filteredMnemonics.forEach((_, i) => {
                      next[i] = true;
                    });
                  }
                  setFlippedTricks(next);
                }}
                className="text-xs font-semibold text-rose-700 dark:text-rose-300 hover:underline cursor-pointer shrink-0"
              >
                {filteredMnemonics.every((_, i) => flippedTricks[i]) ? 'Fold All' : 'Reveal All'}
              </button>
            </div>

            {filteredMnemonics.length === 0 ? (
              <EmptyState message="No #SKC tricks match your search." />
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredMnemonics.map((item, idx) => {
                  const revealed = Boolean(flippedTricks[idx]);

                  return (
                    <div
                      key={idx}
                      onClick={() =>
                        setFlippedTricks((prev) => ({ ...prev, [idx]: !prev[idx] }))
                      }
                      className="scroll-reveal trick-fold-card dog-ear-card rounded-2xl border border-rose-200/90 dark:border-rose-900/60 bg-white dark:bg-slate-900 p-5 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-2.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                            #SKC Khopcha Concept{item.pageRef ? ` · p. ${item.pageRef}` : ''}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-stone-500 dark:text-slate-400">
                            <RotateCw className="w-3 h-3" />
                            <span>{revealed ? 'Hide Concept' : 'Reveal Physics'}</span>
                          </span>
                        </div>

                        <h3 className="font-display text-base sm:text-lg font-bold text-stone-900 dark:text-slate-50 mb-2">
                          {item.title}
                        </h3>

                        <blockquote className="rounded-xl bg-rose-50/75 dark:bg-rose-950/35 border border-rose-100 dark:border-rose-900/50 p-3.5 text-sm font-medium text-rose-950 dark:text-rose-100 leading-relaxed">
                          {item.trick}
                        </blockquote>

                        {item.memeDiagram && (
                          <div className="mt-3" onClick={(e) => e.stopPropagation()}>
                            <DiagramViewer diagram={item.memeDiagram} />
                          </div>
                        )}
                      </div>

                      {revealed && (
                        <div className="mt-3 pt-3 border-t border-stone-100 dark:border-slate-800 text-xs sm:text-sm text-stone-700 dark:text-slate-200 leading-relaxed">
                          <span className="font-semibold text-stone-900 dark:text-slate-100">
                            When & How to Apply:{' '}
                          </span>
                          <span
                            dangerouslySetInnerHTML={{ __html: renderMathInHtml(item.mapping) }}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: KAAM KA DABBA & IMP POINTS */}
        {activeTab === 'imp' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-1.5">
              {['All', 'Kaam Ka Dabba', 'Formula', 'Graph', 'Trap', 'Syllabus'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setImpCatFilter(cat)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer min-h-[36px] ${
                    impCatFilter === cat
                      ? 'bg-amber-600 text-white shadow-xs'
                      : 'bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-700 text-stone-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {filteredImpPoints.length === 0 ? (
              <EmptyState message="No Kaam Ka Dabba or important points match your filter." />
            ) : (
              <div className="space-y-4">
                {filteredImpPoints.map((pt, idx) => (
                  <article
                    key={idx}
                    className="scroll-reveal dog-ear-card rounded-2xl border border-stone-200/90 dark:border-slate-700/80 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="font-display text-lg font-bold text-stone-900 dark:text-slate-50">
                        {pt.title}
                      </h3>
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                          pt.category === 'Kaam Ka Dabba'
                            ? 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                            : pt.category === 'Trap'
                            ? 'bg-red-100 dark:bg-red-950/70 text-red-700 dark:text-red-300'
                            : pt.category === 'Graph'
                            ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                            : pt.category === 'Syllabus'
                            ? 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                            : 'bg-blue-100 dark:bg-blue-950/70 text-blue-700 dark:text-blue-300'
                        }`}
                      >
                        {pt.category}
                      </span>
                    </div>

                    <div
                      className="text-sm text-stone-800 dark:text-slate-200 leading-relaxed [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:space-y-1.5 [&_p]:my-2"
                      dangerouslySetInnerHTML={{ __html: renderMathInHtml(pt.detailHtml) }}
                    />

                    {pt.diagram && <DiagramViewer diagram={pt.diagram} />}
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

const EmptyState: React.FC<{ message: string }> = ({ message }) => (
  <div className="rounded-2xl border border-dashed border-stone-300 dark:border-slate-700 bg-white/60 dark:bg-slate-900/50 p-10 text-center text-sm text-stone-500 dark:text-slate-400">
    {message}
  </div>
);
