export interface Chapter {
  id: string;
  title: string;
  order: number;
  description?: string;
}

export interface Lesson {
  id: string;
  chapterId: string;
  title: string;
  /** Clean HTML string (from built-in starter lessons or converted from .docx via mammoth) */
  contentHtml: string;
  /** Original filename if imported from .docx */
  sourceFileName?: string;
  /** Student's personal handwritten-style summary / sticky note for this lesson */
  personalNote: string;
  /** Whether the student marked this lesson as mastered */
  mastered: boolean;
  /** Whether bookmarked for quick revision */
  bookmarked: boolean;
  createdAt: number;
  updatedAt: number;
}

export type OptionKey = 'A' | 'B' | 'C' | 'D';

export interface QuizQuestion {
  id: string;
  chapterId: string;
  prompt: string;
  options: Record<OptionKey, string>;
  correctOption: OptionKey;
  explanation: string;
  sourceLabel?: string;
  createdAt: number;
}

export interface StudentProfile {
  id: string;
  name: string;
  className: string;
  loginCount: number;
  createdAt: number;
  lastLoginAt: number;
}

export interface VisitStats {
  totalVisits: number;
  lastVisitAt: number;
}

export interface QuizAttemptSummary {
  id: string;
  mode: 'practice' | 'exam';
  chapterLabel: string;
  totalQuestions: number;
  correctCount: number;
  scoreTen: number;
  durationSeconds: number;
  completedAt: number;
  studentId?: string;
  studentName?: string;
  studentClass?: string;
}

export interface NotebookBundle {
  version: number;
  exportedAt: number;
  chapters: Chapter[];
  lessons: Lesson[];
  questions: QuizQuestion[];
  wrongQuestionIds: string[];
  attempts: QuizAttemptSummary[];
  students?: StudentProfile[];
  activeStudentId?: string | null;
  visitStats?: VisitStats;
}

export type AppView = 'study' | 'quiz';
