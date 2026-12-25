import {useEffect, useMemo, useState} from 'react';
import {DocxImportModal} from './components/DocxImportModal';
import {QuizWorkspace} from './components/QuizWorkspace';
import {StudentAccountModal} from './components/StudentAccountModal';
import {StudyWorkspace} from './components/StudyWorkspace';
import {TopNav} from './components/TopNav';
import {
  AppView,
  Chapter,
  Lesson,
  QuizAttemptSummary,
  StudentProfile,
} from './types/notebook';
import {
  getDefaultState,
  loadNotebookState,
  NotebookState,
  saveNotebookState,
} from './utils/storage';

const VISIT_SESSION_KEY = 'sotay_toan12_visit_counted_v1';

export default function App() {
  const [state, setState] = useState<NotebookState>(getDefaultState);
  const [isLoaded, setIsLoaded] = useState(false);

  const [activeView, setActiveView] = useState<AppView>('study');
  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    getDefaultState().lessons[0]?.id ?? '',
  );
  const [quizChapterFilter, setQuizChapterFilter] = useState<string | undefined>(
    undefined,
  );

  // Modals
  const [docxModalOpen, setDocxModalOpen] = useState(false);
  const [docxModalChapterId, setDocxModalChapterId] = useState<string>('');
  const [accountModalOpen, setAccountModalOpen] = useState(false);

  // Load persisted IndexedDB / localStorage state on mount & count 1 visit per session
  useEffect(() => {
    let active = true;
    void loadNotebookState().then((loaded) => {
      if (!active) return;

      let nextState = loaded;
      try {
        if (!window.sessionStorage.getItem(VISIT_SESSION_KEY)) {
          window.sessionStorage.setItem(VISIT_SESSION_KEY, '1');
          nextState = {
            ...loaded,
            visitStats: {
              totalVisits: (loaded.visitStats?.totalVisits ?? 0) + 1,
              lastVisitAt: Date.now(),
            },
          };
        }
      } catch {
        nextState = {
          ...loaded,
          visitStats: {
            totalVisits: (loaded.visitStats?.totalVisits ?? 0) + 1,
            lastVisitAt: Date.now(),
          },
        };
      }

      setState(nextState);
      if (nextState.lessons.length > 0) {
        setSelectedLessonId(nextState.lessons[0].id);
      }
      setIsLoaded(true);
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist every state update after initial load
  useEffect(() => {
    if (!isLoaded) return;
    void saveNotebookState(state);
  }, [state, isLoaded]);

  const activeStudent = useMemo<StudentProfile | null>(() => {
    if (!state.activeStudentId) return null;
    return state.students.find((s) => s.id === state.activeStudentId) ?? null;
  }, [state.students, state.activeStudentId]);

  const handleLoginStudent = (name: string, className: string) => {
    const now = Date.now();
    const normName = name.trim().toLowerCase();
    const normClass = className.trim().toLowerCase();

    setState((prev) => {
      const existing = prev.students.find(
        (s) =>
          s.name.trim().toLowerCase() === normName &&
          s.className.trim().toLowerCase() === normClass,
      );
      if (existing) {
        return {
          ...prev,
          activeStudentId: existing.id,
          students: prev.students.map((s) =>
            s.id === existing.id
              ? {...s, loginCount: s.loginCount + 1, lastLoginAt: now}
              : s,
          ),
        };
      }
      const created: StudentProfile = {
        id: `st-${now}-${Math.random().toString(36).slice(2, 6)}`,
        name: name.trim(),
        className: className.trim(),
        loginCount: 1,
        createdAt: now,
        lastLoginAt: now,
      };
      return {
        ...prev,
        activeStudentId: created.id,
        students: [created, ...prev.students],
      };
    });
  };

  const handleSwitchStudent = (studentId: string) => {
    const now = Date.now();
    setState((prev) => ({
      ...prev,
      activeStudentId: studentId,
      students: prev.students.map((s) =>
        s.id === studentId
          ? {...s, loginCount: s.loginCount + 1, lastLoginAt: now}
          : s,
      ),
    }));
  };

  const handleLogoutStudent = () => {
    setState((prev) => ({
      ...prev,
      activeStudentId: null,
    }));
  };

  const handleOpenDocxImport = (defaultChapterId?: string) => {
    setDocxModalChapterId(defaultChapterId || state.chapters[0]?.id || '');
    setDocxModalOpen(true);
  };

  const handleSaveLessons = (
    newLessons: Omit<Lesson, 'id' | 'createdAt' | 'updatedAt'>[],
    newChapter?: Chapter,
  ) => {
    const now = Date.now();
    const created: Lesson[] = newLessons.map((item, idx) => ({
      ...item,
      id: `ls-${now}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: now + idx,
      updatedAt: now + idx,
    }));

    setState((prev) => ({
      ...prev,
      chapters: newChapter ? [...prev.chapters, newChapter] : prev.chapters,
      lessons: [...prev.lessons, ...created],
    }));

    if (created.length > 0) {
      setSelectedLessonId(created[0].id);
      setActiveView('study');
    }
  };

  const handleUpdateLesson = (lessonId: string, patch: Partial<Lesson>) => {
    setState((prev) => ({
      ...prev,
      lessons: prev.lessons.map((ls) =>
        ls.id === lessonId ? {...ls, ...patch} : ls,
      ),
    }));
  };

  const handleDeleteLesson = (lessonId: string) => {
    setState((prev) => {
      const remaining = prev.lessons.filter((l) => l.id !== lessonId);
      if (selectedLessonId === lessonId) {
        setSelectedLessonId(remaining[0]?.id ?? '');
      }
      return {...prev, lessons: remaining};
    });
  };

  const handleRecordAttempt = (
    summary: QuizAttemptSummary,
    newlyWrongIds: string[],
    resolvedRightIds: string[],
  ) => {
    setState((prev) => {
      const wrongSet = new Set(prev.wrongQuestionIds);
      for (const id of resolvedRightIds) wrongSet.delete(id);
      for (const id of newlyWrongIds) wrongSet.add(id);

      return {
        ...prev,
        wrongQuestionIds: Array.from(wrongSet),
        attempts: [summary, ...prev.attempts].slice(0, 200),
      };
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F4F7FB] text-[#0F172A]">
      <TopNav
        activeView={activeView}
        activeStudent={activeStudent}
        onSelectView={(view) => {
          if (view !== 'quiz') setQuizChapterFilter(undefined);
          setActiveView(view);
        }}
        onOpenDocxImport={() => handleOpenDocxImport()}
        onOpenAccount={() => setAccountModalOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'study' && (
          <StudyWorkspace
            chapters={state.chapters}
            lessons={state.lessons}
            selectedLessonId={selectedLessonId}
            onSelectLesson={setSelectedLessonId}
            onUpdateLesson={handleUpdateLesson}
            onDeleteLesson={handleDeleteLesson}
            onOpenDocxImport={handleOpenDocxImport}
            onPracticeChapter={(chapterId) => {
              setQuizChapterFilter(chapterId);
              setActiveView('quiz');
            }}
          />
        )}

        {activeView === 'quiz' && (
          <QuizWorkspace
            chapters={state.chapters}
            questions={state.questions}
            wrongQuestionIds={state.wrongQuestionIds}
            attempts={state.attempts}
            activeStudent={activeStudent}
            students={state.students}
            visitStats={state.visitStats}
            initialChapterFilter={quizChapterFilter}
            onOpenAccount={() => setAccountModalOpen(true)}
            onRecordAttempt={handleRecordAttempt}
          />
        )}
      </main>

      <footer className="border-t border-[#DCE4EE] bg-white mt-12">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-xs text-[#475569]">
          GVTH: Nguyễn Văn Chúng - Toán -THPT Nguyễn Bỉnh Khiêm
        </div>
      </footer>

      <DocxImportModal
        isOpen={docxModalOpen}
        chapters={state.chapters}
        defaultChapterId={docxModalChapterId}
        onClose={() => setDocxModalOpen(false)}
        onSaveLessons={handleSaveLessons}
      />

      <StudentAccountModal
        isOpen={accountModalOpen}
        students={state.students}
        activeStudent={activeStudent}
        attempts={state.attempts}
        visitStats={state.visitStats}
        onClose={() => setAccountModalOpen(false)}
        onLogin={handleLoginStudent}
        onSwitchStudent={handleSwitchStudent}
        onLogout={handleLogoutStudent}
      />
    </div>
  );
}
