import {
  STARTER_CHAPTERS,
  STARTER_LESSONS,
  STARTER_QUESTIONS,
} from '../data/starterData';
import {
  Chapter,
  Lesson,
  QuizAttemptSummary,
  QuizQuestion,
  StudentProfile,
  VisitStats,
} from '../types/notebook';

const DB_NAME = 'sotay_toan12_db';
const DB_VERSION = 1;
const STORE_NAME = 'notebook_state';
const STATE_KEY = 'main_bundle';
const LS_FALLBACK_KEY = 'sotay_toan12_fallback_v1';

export const CURRENT_DATA_VERSION = 6;

const LEGACY_CHAPTER_MAP: Record<string, string> = {
  'ch-1-ham-so': 'ch-1',
  'ch-2-tich-phan': 'ch-4',
  'ch-3-oxyz': 'ch-5',
  'ch-4-xac-suat': 'ch-6',
};

export interface NotebookState {
  chapters: Chapter[];
  lessons: Lesson[];
  questions: QuizQuestion[];
  wrongQuestionIds: string[];
  attempts: QuizAttemptSummary[];
  students: StudentProfile[];
  activeStudentId: string | null;
  visitStats: VisitStats;
  bundleStamp?: number;
  dataVersion?: number;
}

interface PreloadedPayload {
  exportedAt: number;
  state: NotebookState;
}

declare global {
  interface Window {
    __PRELOADED_NOTEBOOK__?: PreloadedPayload;
  }
}

export function getDefaultState(): NotebookState {
  const preloaded =
    typeof window !== 'undefined' ? window.__PRELOADED_NOTEBOOK__ : undefined;
  if (preloaded && preloaded.state) {
    return normalizeLoadedState(
      {
        ...preloaded.state,
        bundleStamp: preloaded.exportedAt,
      },
      undefined,
    );
  }
  return {
    chapters: STARTER_CHAPTERS,
    lessons: STARTER_LESSONS,
    questions: STARTER_QUESTIONS,
    wrongQuestionIds: [],
    attempts: [],
    students: [],
    activeStudentId: null,
    visitStats: {
      totalVisits: 0,
      lastVisitAt: 0,
    },
    dataVersion: CURRENT_DATA_VERSION,
  };
}

function normalizeLoadedState(
  data: Partial<NotebookState>,
  preloaded?: PreloadedPayload,
): NotebookState {
  // If opened from a freshly exported standalone index.html with a newer bundleStamp,
  // prefer the embedded lessons/questions from that exported file.
  if (
    preloaded &&
    preloaded.state &&
    (!data.bundleStamp || preloaded.exportedAt > data.bundleStamp)
  ) {
    return normalizeLoadedState(
      {
        ...preloaded.state,
        bundleStamp: preloaded.exportedAt,
      },
      undefined,
    );
  }

  let chapters =
    Array.isArray(data.chapters) && data.chapters.length > 0
      ? data.chapters
      : STARTER_CHAPTERS;
  let lessons = Array.isArray(data.lessons) ? data.lessons : STARTER_LESSONS;
  let questions = Array.isArray(data.questions) ? data.questions : STARTER_QUESTIONS;
  let wrongQuestionIds = Array.isArray(data.wrongQuestionIds)
    ? data.wrongQuestionIds
    : [];

  if ((data.dataVersion ?? 0) < CURRENT_DATA_VERSION) {
    const starterChapterIds = new Set(STARTER_CHAPTERS.map((c) => c.id));
    const customChapters = chapters.filter(
      (c) => !LEGACY_CHAPTER_MAP[c.id] && !starterChapterIds.has(c.id),
    );
    chapters = [...STARTER_CHAPTERS, ...customChapters];

    const starterLessonMap = new Map(STARTER_LESSONS.map((s) => [s.id, s]));
    const existingLessonMap = new Map(lessons.map((ls) => [ls.id, ls]));
    const updatedStarterLessons = STARTER_LESSONS.map((fresh) => {
      const existing = existingLessonMap.get(fresh.id);
      if (!existing) return fresh;
      return {
        ...existing,
        chapterId: fresh.chapterId,
        contentHtml: fresh.contentHtml,
        title: fresh.title,
      };
    });
    const customLessons = lessons
      .filter((ls) => !starterLessonMap.has(ls.id))
      .map((ls) => ({
        ...ls,
        chapterId: LEGACY_CHAPTER_MAP[ls.chapterId] ?? ls.chapterId,
      }));
    lessons = [...updatedStarterLessons, ...customLessons];

    const customQuestions = questions
      .filter((q) => !q.id.startsWith('q-'))
      .map((q) => ({
        ...q,
        chapterId: LEGACY_CHAPTER_MAP[q.chapterId] ?? q.chapterId,
      }));
    questions = [...STARTER_QUESTIONS, ...customQuestions];

    const validQIds = new Set(questions.map((q) => q.id));
    wrongQuestionIds = wrongQuestionIds.filter((id) => validQIds.has(id));
  }

  return {
    chapters,
    lessons,
    questions,
    wrongQuestionIds,
    attempts: Array.isArray(data.attempts) ? data.attempts : [],
    students: Array.isArray(data.students) ? data.students : [],
    activeStudentId:
      typeof data.activeStudentId === 'string' ? data.activeStudentId : null,
    visitStats:
      data.visitStats && typeof data.visitStats.totalVisits === 'number'
        ? data.visitStats
        : {totalVisits: 0, lastVisitAt: 0},
    bundleStamp: data.bundleStamp,
    dataVersion: CURRENT_DATA_VERSION,
  };
}

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB unavailable'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Failed to open IndexedDB'));
  });
}

export async function loadNotebookState(): Promise<NotebookState> {
  const preloaded =
    typeof window !== 'undefined' ? window.__PRELOADED_NOTEBOOK__ : undefined;

  try {
    const db = await openDatabase();
    return await new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.get(STATE_KEY);
      req.onsuccess = () => {
        if (req.result && typeof req.result === 'object') {
          resolve(
            normalizeLoadedState(req.result as Partial<NotebookState>, preloaded),
          );
        } else {
          resolve(getDefaultState());
        }
      };
      req.onerror = () => resolve(getDefaultState());
    });
  } catch {
    try {
      const raw = window.localStorage.getItem(LS_FALLBACK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<NotebookState>;
        return normalizeLoadedState(parsed, preloaded);
      }
    } catch {
      // Ignore parse failures and fall back to starter data
    }
    return getDefaultState();
  }
}

export async function saveNotebookState(state: NotebookState): Promise<void> {
  try {
    const db = await openDatabase();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(state, STATE_KEY);
      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    try {
      window.localStorage.setItem(LS_FALLBACK_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors in fallback
    }
  }
}

/**
 * Generates and downloads a self-contained single-file `index.html` containing
 * the entire application plus the user's current lessons, notes, and quiz bank.
 */
export async function exportStandaloneIndexHtml(
  state: NotebookState,
): Promise<boolean> {
  let baseHtml: string | null = null;

  // 1. In Vite dev preview, fetch the prebuilt single-file dist/index.html
  try {
    const res = await fetch('/__standalone_bundle.html', {cache: 'no-store'});
    if (res.ok) {
      const text = await res.text();
      if (text.includes('<script') && !text.includes('/src/main.tsx')) {
        baseHtml = text;
      }
    }
  } catch {
    // Not in dev preview or route unavailable; fall back to current document
  }

  // 2. If running inside an already-bundled standalone index.html, clone current DOM
  if (!baseHtml && typeof document !== 'undefined') {
    const isDevUnbundled = Boolean(
      document.querySelector('script[src*="/src/main.tsx"]'),
    );
    if (!isDevUnbundled) {
      baseHtml = '<!doctype html>\n' + document.documentElement.outerHTML;
    }
  }

  if (!baseHtml) {
    return false;
  }

  const doc = new DOMParser().parseFromString(baseHtml, 'text/html');
  const rootEl = doc.getElementById('root');
  if (rootEl) {
    rootEl.innerHTML = '';
  }

  const oldPreload = doc.getElementById('preloaded-notebook-data');
  if (oldPreload) {
    oldPreload.remove();
  }

  const payload: PreloadedPayload = {
    exportedAt: Date.now(),
    state,
  };
  const safeJson = JSON.stringify(payload).replace(/<\/script/gi, '<\\/script');

  const preloadScript = doc.createElement('script');
  preloadScript.id = 'preloaded-notebook-data';
  preloadScript.textContent = `window.__PRELOADED_NOTEBOOK__=${safeJson};`;

  // Insert before the module script in head/body so it executes before React mounts
  if (doc.head.firstChild) {
    doc.head.insertBefore(preloadScript, doc.head.firstChild);
  } else {
    doc.head.appendChild(preloadScript);
  }

  const finalHtml = '<!doctype html>\n' + doc.documentElement.outerHTML;
  const blob = new Blob([finalHtml], {type: 'text/html;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'index.html';
  a.click();
  URL.revokeObjectURL(url);
  return true;
}
