export type SubjectCategory = 'Physics' | 'Chemistry' | 'Mathematics';

export type DiagramKind = 'question' | 'graph' | 'meme' | 'theory' | 'dabba' | 'solution';

export interface DiagramRef {
  caption: string;
  page: number;
  box: [number, number, number, number]; // [ymin, xmin, ymax, xmax] normalized 0-1000
  kind?: DiagramKind;
  fallbackSvg?: string;
}

export interface TableData {
  headers: string[];
  rows: string[][];
}

export interface NoteSection {
  heading: string;
  syllabusTag: string; // e.g., "JEE Main & Adv" | "Removed from Mains 2025" | "JEE Advanced Focus"
  contentHtml: string;
  tables?: TableData[];
  diagrams?: DiagramRef[];
  derivationHtml?: string;
}

export interface QuestionItem {
  qNo: number;
  tag: string; // e.g., "Q." | "SSSQ" | "Thanos" | "Homework" | "Circuit" | "Irodov"
  syllabusTag?: string;
  questionHtml: string;
  diagram?: DiagramRef;
  solutionDiagram?: DiagramRef;
  options?: string[];
  answer: string;
  solutionHtml: string;
}

export interface MnemonicItem {
  title: string;
  trick: string;
  mapping: string;
  pageRef?: number;
  memeDiagram?: DiagramRef;
}

export interface ImportantPointItem {
  title: string;
  category: 'Kaam Ka Dabba' | 'Formula' | 'Graph' | 'Trap' | 'Syllabus';
  syllabusTag?: string;
  detailHtml: string;
  diagram?: DiagramRef;
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  bookPageRange?: string;
  pdfPageStart?: number;
  notes: NoteSection[];
  questions: QuestionItem[];
  mnemonics: MnemonicItem[];
  importantPoints: ImportantPointItem[];
}

export interface PdfVolumeSource {
  assetKey: string;
  url: string;
  manifestUrl?: string;
  bundledPdfUrl?: string;
  bundledPdfManifestUrl?: string;
  numPages: number;
  pageOffset: number;
  label?: string;
}

export interface Book {
  id: string;
  title: string;
  author: string;
  subjectCategory?: SubjectCategory;
  subject: string;
  accentColor: string;
  subtitle?: string;
  totalPages?: number;
  pdfAssetKey?: string;
  bundledPdfUrl?: string;
  bundledPdfManifestUrl?: string;
  bundledVolumes?: PdfVolumeSource[];
  chapters: Chapter[];
}

