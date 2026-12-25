import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {
  Chapter,
  OptionKey,
  QuizAttemptSummary,
  QuizQuestion,
  StudentProfile,
  VisitStats,
} from '../types/notebook';
import {
  buildBalancedQuizSession,
  getAnswerDistribution,
  OPTION_KEYS,
} from '../utils/quizShuffle';
import {MathHtml} from './MathHtml';

interface QuizWorkspaceProps {
  chapters: Chapter[];
  questions: QuizQuestion[];
  wrongQuestionIds: string[];
  attempts: QuizAttemptSummary[];
  activeStudent: StudentProfile | null;
  students: StudentProfile[];
  visitStats: VisitStats;
  initialChapterFilter?: string;
  onOpenAccount: () => void;
  onRecordAttempt: (
    summary: QuizAttemptSummary,
    newlyWrongIds: string[],
    resolvedRightIds: string[],
  ) => void;
}

type QuizStage = 'setup' | 'active' | 'result';
type QuizMode = 'practice' | 'exam';

function formatDuration(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function QuizWorkspace({
  chapters,
  questions,
  wrongQuestionIds,
  attempts,
  activeStudent,
  students,
  visitStats,
  initialChapterFilter,
  onOpenAccount,
  onRecordAttempt,
}: QuizWorkspaceProps) {
  const [stage, setStage] = useState<QuizStage>('setup');
  const [mode, setMode] = useState<QuizMode>('practice');
  const [attemptScope, setAttemptScope] = useState<'all' | 'mine'>('all');
  const [chapterFilter, setChapterFilter] = useState<string>(
    initialChapterFilter || 'all',
  );
  const [questionLimit, setQuestionLimit] = useState<number>(10);
  const [examMinutes, setExamMinutes] = useState<number>(15);
  const [shuffleQuestions, setShuffleQuestions] = useState<boolean>(true);
  const [shuffleOptions, setShuffleOptions] = useState<boolean>(true);

  // Active session state
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
  const [flaggedIds, setFlaggedIds] = useState<Set<string>>(new Set());
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [remainingSeconds, setRemainingSeconds] = useState<number>(0);
  const [lastSummary, setLastSummary] = useState<QuizAttemptSummary | null>(null);

  // Sync if user jumped from a specific chapter in Study Workspace
  useEffect(() => {
    if (initialChapterFilter) {
      setChapterFilter(initialChapterFilter);
      setStage('setup');
    }
  }, [initialChapterFilter]);

  const sortedChapters = useMemo(
    () => [...chapters].sort((a, b) => a.order - b.order),
    [chapters],
  );

  const availablePool = useMemo(() => {
    if (chapterFilter === 'all') return questions;
    if (chapterFilter === 'wrong') {
      const wrongSet = new Set(wrongQuestionIds);
      return questions.filter((q) => wrongSet.has(q.id));
    }
    return questions.filter((q) => q.chapterId === chapterFilter);
  }, [questions, chapterFilter, wrongQuestionIds]);

  const finishSession = (
    currentAnswers: Record<string, OptionKey>,
    activePool: QuizQuestion[],
    durationSec: number,
  ) => {
    let correctCount = 0;
    const newlyWrong: string[] = [];
    const resolvedRight: string[] = [];

    for (const q of activePool) {
      const picked = currentAnswers[q.id];
      if (picked === q.correctOption) {
        correctCount += 1;
        resolvedRight.push(q.id);
      } else {
        newlyWrong.push(q.id);
      }
    }

    const total = activePool.length;
    const scoreTen = total > 0 ? Math.round((correctCount / total) * 100) / 10 : 0;
    const chapterName =
      chapterFilter === 'all'
        ? 'Tổng hợp các chương'
        : chapterFilter === 'wrong'
          ? 'Ôn lại câu làm sai'
          : chapters.find((c) => c.id === chapterFilter)?.title ?? 'Chuyên đề';

    const summary: QuizAttemptSummary = {
      id: `attempt-${Date.now()}`,
      mode,
      chapterLabel: chapterName,
      totalQuestions: total,
      correctCount,
      scoreTen,
      durationSeconds: durationSec,
      completedAt: Date.now(),
      studentId: activeStudent?.id,
      studentName: activeStudent?.name,
      studentClass: activeStudent?.className,
    };

    setLastSummary(summary);
    setStage('result');
    onRecordAttempt(summary, newlyWrong, resolvedRight);
  };

  // Timer effect during active stage
  useEffect(() => {
    if (stage !== 'active') return;
    const timer = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
      if (mode === 'exam') {
        setRemainingSeconds((prev) => {
          if (prev <= 1) {
            window.clearInterval(timer);
            finishSession(answers, sessionQuestions, examMinutes * 60);
            return 0;
          }
          return prev - 1;
        });
      }
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, mode, answers, sessionQuestions, examMinutes]);

  const startSession = (overridePool?: QuizQuestion[]) => {
    const base = overridePool ?? availablePool;
    if (base.length === 0) return;

    const sliced = buildBalancedQuizSession(base, {
      limit: overridePool ? 0 : questionLimit,
      shuffleQuestions,
      shuffleOptions,
    });

    setSessionQuestions(sliced);
    setCurrentIdx(0);
    setAnswers({});
    setFlaggedIds(new Set());
    setElapsedSeconds(0);
    setRemainingSeconds(examMinutes * 60);
    setLastSummary(null);
    setStage('active');
  };

  const handleSelectOption = (questionId: string, opt: OptionKey) => {
    // In practice mode, lock option once chosen so student immediately studies explanation
    if (mode === 'practice' && answers[questionId]) return;
    setAnswers((prev) => ({...prev, [questionId]: opt}));
  };

  const toggleFlag = (questionId: string) => {
    setFlaggedIds((prev) => {
      const next = new Set(prev);
      if (next.has(questionId)) next.delete(questionId);
      else next.add(questionId);
      return next;
    });
  };

  // --- STAGE 1: SETUP ---
  if (stage === 'setup') {
    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left: Configuration Form */}
          <section className="lg:col-span-7 bg-white border border-[#DCE4EE] rounded-xl p-6 sm:p-8 space-y-6">
            <div>
              <h1 className="text-2xl font-bold text-[#0F172A] text-balance">
                Ôn tập &amp; Kiểm tra Trắc nghiệm
              </h1>
              <p className="text-sm text-[#475569] mt-1">
                Chọn chế độ luyện tập từng câu có lời giải hoặc làm bài kiểm tra tính giờ thang điểm 10.
              </p>
              <div className="mt-3 px-3.5 py-2.5 bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="text-[#0F172A]">
                  {activeStudent ? (
                    <>
                      Đang lưu bài cho: <strong>{activeStudent.name}</strong> ({activeStudent.className})
                    </>
                  ) : (
                    'Chưa đăng nhập — bài làm sẽ lưu dưới dạng Khách.'
                  )}
                </span>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="font-medium text-[#1D4ED8] hover:underline"
                >
                  {activeStudent ? 'Đổi học sinh' : 'Đăng nhập ngay'}
                </button>
              </div>
            </div>

            {/* Mode selector */}
            <div className="space-y-2">
              <span className="block text-sm font-medium text-[#0F172A]">
                1. Chọn hình thức học
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setMode('practice')}
                  className={`text-left p-4 rounded-xl border transition-colors ${
                    mode === 'practice'
                      ? 'bg-blue-50 border-[#1D4ED8] text-[#0F172A]'
                      : 'bg-white border-[#DCE4EE] hover:bg-[#F4F7FB] text-[#0F172A]'
                  }`}
                >
                  <div className="text-sm font-semibold text-[#0F172A]">
                    Ôn tập (Xem lời giải ngay)
                  </div>
                  <p className="text-xs text-[#475569] mt-1">
                    Chọn đáp án và kiểm tra đúng/sai kèm lời giải chi tiết ngay lập tức.
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => setMode('exam')}
                  className={`text-left p-4 rounded-xl border transition-colors ${
                    mode === 'exam'
                      ? 'bg-blue-50 border-[#1D4ED8] text-[#0F172A]'
                      : 'bg-white border-[#DCE4EE] hover:bg-[#F4F7FB] text-[#0F172A]'
                  }`}
                >
                  <div className="text-sm font-semibold text-[#0F172A]">
                    Kiểm tra tính giờ
                  </div>
                  <p className="text-xs text-[#475569] mt-1">
                    Làm toàn bộ đề trước khi nộp bài, chấm điểm thang 10 và thống kê câu sai.
                  </p>
                </button>
              </div>
            </div>

            {/* Chapter filter */}
            <div className="space-y-2">
              <label
                htmlFor="quiz-chapter-select"
                className="block text-sm font-medium text-[#0F172A]"
              >
                2. Chọn phạm vi kiến thức
              </label>
              <select
                id="quiz-chapter-select"
                value={chapterFilter}
                onChange={(e) => setChapterFilter(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm text-[#0F172A] bg-white border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
              >
                <option value="all">Tất cả chương ({questions.length} câu)</option>
                {wrongQuestionIds.length > 0 && (
                  <option value="wrong">
                    Chỉ các câu đã làm sai ({wrongQuestionIds.length} câu)
                  </option>
                )}
                {sortedChapters.map((ch) => {
                  const cnt = questions.filter((q) => q.chapterId === ch.id).length;
                  return (
                    <option key={ch.id} value={ch.id}>
                      {ch.title} ({cnt} câu)
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Count + Timer */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
                  3. Số lượng câu hỏi
                </label>
                <div className="grid grid-cols-4 gap-1 p-1 bg-[#F4F7FB] rounded-lg">
                  {[5, 10, 20, 0].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setQuestionLimit(num)}
                      className={`py-1.5 text-xs font-medium rounded-md tabular-nums transition-colors ${
                        questionLimit === num
                          ? 'bg-white text-[#1D4ED8] shadow-xs'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {num === 0 ? 'Tất cả' : `${num} câu`}
                    </button>
                  ))}
                </div>
              </div>

              {mode === 'exam' && (
                <div>
                  <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Thời gian làm bài
                  </label>
                  <div className="grid grid-cols-4 gap-1 p-1 bg-[#F4F7FB] rounded-lg">
                    {[10, 15, 30, 45].map((min) => (
                      <button
                        key={min}
                        type="button"
                        onClick={() => setExamMinutes(min)}
                        className={`py-1.5 text-xs font-medium rounded-md tabular-nums transition-colors ${
                          examMinutes === min
                            ? 'bg-white text-[#1D4ED8] shadow-xs'
                            : 'text-[#475569] hover:text-[#0F172A]'
                        }`}
                      >
                        {min} phút
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Shuffle toggle + Start CTA */}
            <div className="pt-4 border-t border-[#DCE4EE] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShuffleQuestions((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                    shuffleQuestions
                      ? 'bg-[#0F172A] border-[#0F172A] text-white'
                      : 'bg-white border-[#DCE4EE] text-[#0F172A] hover:bg-[#F4F7FB]'
                  }`}
                >
                  <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{shuffleQuestions ? 'Đang bật: Trộn câu hỏi' : 'Giữ nguyên thứ tự câu'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShuffleOptions((prev) => !prev)}
                  className={`inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-lg border transition-colors ${
                    shuffleOptions
                      ? 'bg-[#0F172A] border-[#0F172A] text-white'
                      : 'bg-white border-[#DCE4EE] text-[#0F172A] hover:bg-[#F4F7FB]'
                  }`}
                >
                  <Shuffle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{shuffleOptions ? 'Đang bật: Trộn đều đáp án A–D' : 'Giữ nguyên đáp án'}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => startSession()}
                disabled={availablePool.length === 0}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
              >
                <span>
                  {availablePool.length === 0
                    ? 'Chưa có câu hỏi trong mục này'
                    : mode === 'practice'
                      ? 'Bắt đầu ôn tập'
                      : 'Bắt đầu làm bài kiểm tra'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </section>

          {/* Right: Question Bank Summary */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-[#DCE4EE] rounded-xl p-6 space-y-4">
              <div>
                <h2 className="text-base font-semibold text-[#0F172A]">
                  Ngân hàng câu hỏi hiện có
                </h2>
                <p className="text-xs text-[#475569] mt-0.5 tabular-nums">
                  Tổng cộng {questions.length} câu trắc nghiệm · {wrongQuestionIds.length} câu cần ôn lại
                </p>
              </div>

              <div className="divide-y divide-[#DCE4EE] border-t border-[#DCE4EE]">
                {sortedChapters.map((ch) => {
                  const count = questions.filter((q) => q.chapterId === ch.id).length;
                  return (
                    <div
                      key={ch.id}
                      className="py-2.5 flex items-center justify-between gap-4 text-sm"
                    >
                      <span className="text-[#0F172A] truncate">{ch.title}</span>
                      <span className="font-mono-tabular text-xs font-medium text-[#475569] shrink-0">
                        {count} câu
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Local access & student stats */}
            <div className="bg-white border border-[#DCE4EE] rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#0F172A]">
                  Thống kê trên thiết bị này
                </h2>
                <button
                  type="button"
                  onClick={onOpenAccount}
                  className="text-xs font-medium text-[#1D4ED8] hover:underline"
                >
                  Xem danh sách
                </button>
              </div>
              <div className="grid grid-cols-3 gap-3 bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg p-3 text-center">
                <div>
                  <p className="text-lg font-bold text-[#1D4ED8] tabular-nums">
                    {visitStats.totalVisits}
                  </p>
                  <p className="text-xs text-[#475569]">Lượt truy cập</p>
                </div>
                <div className="border-x border-[#DCE4EE]">
                  <p className="text-lg font-bold text-[#0F172A] tabular-nums">
                    {students.length}
                  </p>
                  <p className="text-xs text-[#475569]">Học sinh</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[#0F172A] tabular-nums">
                    {attempts.length}
                  </p>
                  <p className="text-xs text-[#475569]">Lượt làm bài</p>
                </div>
              </div>
            </div>

            {/* Recent Attempts */}
            <div className="bg-white border border-[#DCE4EE] rounded-xl p-6 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-semibold text-[#0F172A]">
                  Lịch sử làm bài gần đây
                </h2>
                {activeStudent && (
                  <div className="inline-flex p-0.5 bg-[#F4F7FB] rounded-md text-xs">
                    <button
                      type="button"
                      onClick={() => setAttemptScope('mine')}
                      className={`px-2 py-1 rounded transition-colors ${
                        attemptScope === 'mine'
                          ? 'bg-white text-[#1D4ED8] font-medium shadow-xs'
                          : 'text-[#475569]'
                      }`}
                    >
                      Của tôi
                    </button>
                    <button
                      type="button"
                      onClick={() => setAttemptScope('all')}
                      className={`px-2 py-1 rounded transition-colors ${
                        attemptScope === 'all'
                          ? 'bg-white text-[#1D4ED8] font-medium shadow-xs'
                          : 'text-[#475569]'
                      }`}
                    >
                      Tất cả
                    </button>
                  </div>
                )}
              </div>
              {(() => {
                const visibleAttempts =
                  activeStudent && attemptScope === 'mine'
                    ? attempts.filter((a) => a.studentId === activeStudent.id)
                    : attempts;
                if (visibleAttempts.length === 0) {
                  return (
                    <p className="text-sm text-[#475569]">
                      Chưa có lượt làm bài nào. Điểm số các lần ôn tập sẽ lưu tự động tại đây.
                    </p>
                  );
                }
                return (
                  <div className="divide-y divide-[#DCE4EE]">
                    {visibleAttempts.slice(0, 8).map((att) => (
                      <div
                        key={att.id}
                        className="py-2.5 flex items-center justify-between gap-4 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="font-medium text-[#0F172A] truncate">
                            {att.chapterLabel}
                          </p>
                          <p className="text-xs text-[#475569]">
                            {att.studentName
                              ? `${att.studentName}${att.studentClass ? ` (${att.studentClass})` : ''}`
                              : 'Khách'}
                            {' · '}
                            {att.mode === 'exam' ? 'Kiểm tra' : 'Ôn tập'} ·{' '}
                            <span className="tabular-nums">
                              {att.correctCount}/{att.totalQuestions} câu đúng
                            </span>
                          </p>
                        </div>
                        <span className="font-mono-tabular text-sm font-semibold text-[#1D4ED8] shrink-0">
                          {att.scoreTen.toFixed(1)} đ
                        </span>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>
          </aside>
        </div>
      </div>
    );
  }

  // --- STAGE 2: ACTIVE SESSION ---
  if (stage === 'active') {
    const activeQ = sessionQuestions[currentIdx];
    const picked = activeQ ? answers[activeQ.id] : undefined;
    const isAnswered = Boolean(picked);
    const showImmediateFeedback = mode === 'practice' && isAnswered;
    const answeredCount = Object.keys(answers).length;

    return (
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
        {/* Session Status Header */}
        <div className="bg-white border border-[#DCE4EE] rounded-xl px-5 py-3.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setStage('setup')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#475569] hover:text-[#0F172A]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Thoát</span>
            </button>
            <span className="text-[#DCE4EE]" aria-hidden="true">
              |
            </span>
            <span className="text-sm font-semibold text-[#0F172A]">
              {mode === 'practice' ? 'Chế độ Ôn tập' : 'Chế độ Kiểm tra'}
            </span>
            <span className="text-xs text-[#475569] tabular-nums hidden sm:inline">
              Đã chọn {answeredCount}/{sessionQuestions.length} câu
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="inline-flex items-center gap-1.5 font-mono-tabular text-sm font-medium text-[#0F172A]">
              <Clock className="w-4 h-4 text-[#475569]" aria-hidden="true" />
              <span>
                {mode === 'exam'
                  ? `Còn ${formatDuration(remainingSeconds)}`
                  : formatDuration(elapsedSeconds)}
              </span>
            </div>

            <button
              type="button"
              onClick={() => finishSession(answers, sessionQuestions, elapsedSeconds)}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap"
            >
              {mode === 'exam' ? 'Nộp bài' : 'Kết thúc & Chấm điểm'}
            </button>
          </div>
        </div>

        {/* Two-zone question stage */}
        {activeQ && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Main Question Card */}
            <div className="lg:col-span-8 bg-white border border-[#DCE4EE] rounded-xl p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <div className="text-xs text-[#475569]">
                  <span className="font-mono-tabular font-semibold text-[#1D4ED8]">
                    Câu {currentIdx + 1}/{sessionQuestions.length}
                  </span>
                  <span className="mx-2" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    {chapters.find((c) => c.id === activeQ.chapterId)?.title ?? 'Toán 12'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => toggleFlag(activeQ.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                    flaggedIds.has(activeQ.id)
                      ? 'bg-amber-50 border-amber-300 text-amber-800'
                      : 'bg-white border-[#DCE4EE] text-[#475569] hover:bg-[#F4F7FB]'
                  }`}
                >
                  <Flag className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{flaggedIds.has(activeQ.id) ? 'Đã đánh dấu' : 'Đánh dấu xem lại'}</span>
                </button>
              </div>

              {/* Prompt */}
              <div className="text-base sm:text-lg font-medium text-[#0F172A] leading-relaxed">
                <MathHtml content={activeQ.prompt} mode="text" />
              </div>

              {/* Options */}
              <div className="space-y-3">
                {OPTION_KEYS.map((key) => {
                  const isSelected = picked === key;
                  const isCorrectOpt = activeQ.correctOption === key;

                  let cardClasses =
                    'bg-white border-[#DCE4EE] text-[#0F172A] hover:border-[#1D4ED8] hover:bg-blue-50/40';
                  let badgeText: string | null = null;

                  if (showImmediateFeedback) {
                    if (isCorrectOpt) {
                      cardClasses = 'bg-emerald-50 border-emerald-400 text-emerald-950';
                      badgeText = 'Đáp án đúng';
                    } else if (isSelected && !isCorrectOpt) {
                      cardClasses = 'bg-red-50 border-red-400 text-red-950';
                      badgeText = 'Bạn đã chọn';
                    } else {
                      cardClasses = 'bg-white border-[#DCE4EE] text-[#475569]';
                    }
                  } else if (isSelected) {
                    cardClasses = 'bg-blue-50 border-[#1D4ED8] text-[#0F172A]';
                  }

                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleSelectOption(activeQ.id, key)}
                      className={`w-full text-left p-4 rounded-xl border transition-colors flex items-center justify-between gap-4 ${cardClasses}`}
                    >
                      <div className="flex items-start gap-3">
                        <span
                          className={`w-7 h-7 rounded-lg font-mono-tabular text-sm font-semibold flex items-center justify-center shrink-0 ${
                            isSelected && !showImmediateFeedback
                              ? 'bg-[#1D4ED8] text-white'
                              : 'bg-[#F4F7FB] text-[#0F172A]'
                          }`}
                        >
                          {key}
                        </span>
                        <div className="text-sm sm:text-base pt-0.5">
                          <MathHtml content={activeQ.options[key]} mode="text" />
                        </div>
                      </div>

                      {showImmediateFeedback && badgeText && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold shrink-0">
                          {isCorrectOpt ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                          ) : (
                            <XCircle className="w-4 h-4 text-red-700" aria-hidden="true" />
                          )}
                          <span>{badgeText}</span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Immediate explanation in Practice Mode */}
              {showImmediateFeedback && (
                <div className="p-5 bg-[#F4F7FB] border border-[#DCE4EE] rounded-xl space-y-2">
                  <div className="flex items-center gap-2 text-sm font-semibold">
                    {picked === activeQ.correctOption ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                        <span className="text-emerald-800">Chính xác!</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-700" aria-hidden="true" />
                        <span className="text-red-800">
                          Chưa đúng — Đáp án đúng là {activeQ.correctOption}
                        </span>
                      </>
                    )}
                  </div>
                  <div className="text-sm text-[#0F172A] leading-relaxed">
                    {activeQ.explanation ? (
                      <MathHtml content={activeQ.explanation} mode="text" />
                    ) : (
                      <span>Chưa có lời giải chi tiết cho câu hỏi này.</span>
                    )}
                  </div>
                </div>
              )}

              {/* Prev / Next Navigation */}
              <div className="pt-4 border-t border-[#DCE4EE] flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  disabled={currentIdx === 0}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-[#0F172A] bg-white border border-[#DCE4EE] hover:bg-[#F4F7FB] disabled:opacity-40 rounded-lg"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Câu trước</span>
                </button>

                {currentIdx < sessionQuestions.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentIdx((i) => Math.min(sessionQuestions.length - 1, i + 1))
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#0F172A] hover:bg-slate-800 rounded-lg"
                  >
                    <span>Câu tiếp theo</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => finishSession(answers, sessionQuestions, elapsedSeconds)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
                  >
                    <span>Hoàn thành &amp; Xem kết quả</span>
                  </button>
                )}
              </div>
            </div>

            {/* Right: Question Grid */}
            <aside className="lg:col-span-4 bg-white border border-[#DCE4EE] rounded-xl p-5 space-y-4">
              <h2 className="text-sm font-semibold text-[#0F172A]">Danh sách câu hỏi</h2>
              <div className="grid grid-cols-5 gap-2 max-h-[380px] overflow-y-auto pr-1">
                {sessionQuestions.map((q, idx) => {
                  const ans = answers[q.id];
                  const isCurrent = idx === currentIdx;
                  const isFlagged = flaggedIds.has(q.id);

                  let btnClass = 'bg-[#F4F7FB] border-[#DCE4EE] text-[#0F172A] hover:bg-blue-50';
                  if (mode === 'practice' && ans) {
                    btnClass =
                      ans === q.correctOption
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-red-50 border-red-300 text-red-800';
                  } else if (ans) {
                    btnClass = 'bg-[#1D4ED8] border-[#1D4ED8] text-white';
                  }

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIdx(idx)}
                      className={`relative h-10 rounded-lg border font-mono-tabular text-sm font-medium transition-colors ${btnClass} ${
                        isCurrent ? 'ring-2 ring-[#1D4ED8] ring-offset-1' : ''
                      }`}
                    >
                      {idx + 1}
                      {isFlagged && (
                        <span
                          aria-label="Đánh dấu"
                          className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border border-white"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <div className="pt-3 border-t border-[#DCE4EE] text-xs text-[#475569] space-y-1">
                <p>Ô màu xanh dương / xanh lá: Đã trả lời</p>
                <p>Chấm cam ở góc: Đã đánh dấu xem lại</p>
              </div>
            </aside>
          </div>
        )}
      </div>
    );
  }

  // --- STAGE 3: RESULT & FULL REVIEW ---
  const wrongInAttempt = sessionQuestions.filter((q) => answers[q.id] !== q.correctOption);
  const answerDistribution = getAnswerDistribution(sessionQuestions);

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8 space-y-6">
      {lastSummary && (
        <div className="bg-white border border-[#DCE4EE] rounded-xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs text-[#475569]">
                {lastSummary.mode === 'exam' ? 'Kết quả bài kiểm tra' : 'Tổng kết buổi ôn tập'} ·{' '}
                {lastSummary.chapterLabel}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] mt-1 tabular-nums">
                Điểm số: {lastSummary.scoreTen.toFixed(1)} / 10
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {wrongInAttempt.length > 0 && (
                <button
                  type="button"
                  onClick={() => startSession(wrongInAttempt)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-amber-800 bg-amber-50 border border-amber-200 hover:bg-amber-100 rounded-lg"
                >
                  <RotateCcw className="w-4 h-4" aria-hidden="true" />
                  <span>Làm lại {wrongInAttempt.length} câu sai</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setStage('setup')}
                className="px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
              >
                Tạo đề mới
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-[#DCE4EE]">
            <div className="p-4 bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg">
              <div className="text-xs text-[#475569]">Số câu đúng</div>
              <div className="text-xl font-bold text-emerald-700 font-mono-tabular mt-1">
                {lastSummary.correctCount} / {lastSummary.totalQuestions}
              </div>
            </div>
            <div className="p-4 bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg">
              <div className="text-xs text-[#475569]">Số câu sai / bỏ trống</div>
              <div className="text-xl font-bold text-red-700 font-mono-tabular mt-1">
                {lastSummary.totalQuestions - lastSummary.correctCount}
              </div>
            </div>
            <div className="p-4 bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg">
              <div className="text-xs text-[#475569]">Thời gian hoàn thành</div>
              <div className="text-xl font-bold text-[#0F172A] font-mono-tabular mt-1">
                {formatDuration(lastSummary.durationSeconds)}
              </div>
            </div>
          </div>

          <p className="text-xs text-[#475569] tabular-nums">
            Phân bổ đáp án đúng của đề: <strong className="text-[#0F172A]">A: {answerDistribution.A}</strong> ·{' '}
            <strong className="text-[#0F172A]">B: {answerDistribution.B}</strong> ·{' '}
            <strong className="text-[#0F172A]">C: {answerDistribution.C}</strong> ·{' '}
            <strong className="text-[#0F172A]">D: {answerDistribution.D}</strong>
          </p>
        </div>
      )}

      {/* Itemized answer review */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-[#0F172A]">
          Chi tiết bài làm &amp; Lời giải
        </h2>
        {sessionQuestions.map((q, idx) => {
          const picked = answers[q.id];
          const isCorrect = picked === q.correctOption;

          return (
            <div
              key={q.id}
              className="bg-white border border-[#DCE4EE] rounded-xl p-6 space-y-4"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-2 text-base font-medium text-[#0F172A]">
                  <span className="font-mono-tabular text-[#1D4ED8] shrink-0">
                    Câu {idx + 1}:
                  </span>
                  <MathHtml content={q.prompt} mode="text" />
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 text-xs font-semibold shrink-0 ${
                    isCorrect ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>Đúng</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" aria-hidden="true" />
                      <span>
                        {picked ? `Sai (Chọn ${picked})` : 'Chưa trả lời'} · Đúng: {q.correctOption}
                      </span>
                    </>
                  )}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                {OPTION_KEYS.map((key) => {
                  const isRight = q.correctOption === key;
                  const isUserPick = picked === key;

                  let cls = 'bg-[#F4F7FB] border-[#DCE4EE] text-[#0F172A]';
                  if (isRight) cls = 'bg-emerald-50 border-emerald-300 text-emerald-950 font-medium';
                  else if (isUserPick && !isRight)
                    cls = 'bg-red-50 border-red-300 text-red-900';

                  return (
                    <div
                      key={key}
                      className={`px-3.5 py-2.5 rounded-lg border flex items-start gap-2 ${cls}`}
                    >
                      <span className="font-mono-tabular shrink-0">{key}.</span>
                      <MathHtml content={q.options[key]} mode="text" />
                    </div>
                  );
                })}
              </div>

              {q.explanation && (
                <div className="p-4 bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg text-sm text-[#0F172A] leading-relaxed">
                  <span className="font-semibold text-[#0F172A]">Lời giải: </span>
                  <MathHtml content={q.explanation} mode="text" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
