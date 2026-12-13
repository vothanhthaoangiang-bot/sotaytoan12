import {
  Bookmark,
  CheckCircle2,
  ChevronRight,
  FileText,
  NotebookPen,
  Play,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import {useMemo, useState} from 'react';
import {Chapter, Lesson} from '../types/notebook';
import {MathHtml} from './MathHtml';

interface StudyWorkspaceProps {
  chapters: Chapter[];
  lessons: Lesson[];
  selectedLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  onUpdateLesson: (lessonId: string, patch: Partial<Lesson>) => void;
  onDeleteLesson: (lessonId: string) => void;
  onOpenDocxImport: (defaultChapterId?: string) => void;
  onPracticeChapter: (chapterId: string) => void;
}

type LessonFilter = 'all' | 'bookmarked' | 'pending';

export function StudyWorkspace({
  chapters,
  lessons,
  selectedLessonId,
  onSelectLesson,
  onUpdateLesson,
  onDeleteLesson,
  onOpenDocxImport,
  onPracticeChapter,
}: StudyWorkspaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<LessonFilter>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [noteSavedFeedback, setNoteSavedFeedback] = useState(false);

  const sortedChapters = useMemo(
    () => [...chapters].sort((a, b) => a.order - b.order),
    [chapters],
  );

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return lessons.filter((ls) => {
      if (filter === 'bookmarked' && !ls.bookmarked) return false;
      if (filter === 'pending' && ls.mastered) return false;
      if (!q) return true;
      return (
        ls.title.toLowerCase().includes(q) ||
        ls.personalNote.toLowerCase().includes(q) ||
        (ls.sourceFileName ?? '').toLowerCase().includes(q)
      );
    });
  }, [lessons, searchQuery, filter]);

  const activeLesson = useMemo(() => {
    return (
      lessons.find((l) => l.id === selectedLessonId) ||
      filteredLessons[0] ||
      lessons[0] ||
      null
    );
  }, [lessons, filteredLessons, selectedLessonId]);

  const activeChapter = useMemo(() => {
    if (!activeLesson) return null;
    return chapters.find((c) => c.id === activeLesson.chapterId) ?? null;
  }, [activeLesson, chapters]);

  const masteredCount = useMemo(
    () => lessons.filter((l) => l.mastered).length,
    [lessons],
  );

  const handleNoteChange = (value: string) => {
    if (!activeLesson) return;
    onUpdateLesson(activeLesson.id, {personalNote: value, updatedAt: Date.now()});
    setNoteSavedFeedback(true);
    window.setTimeout(() => setNoteSavedFeedback(false), 1200);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Sidebar: Notebook Index */}
        <aside className="lg:col-span-4 xl:col-span-3 bg-white border border-[#DCE4EE] rounded-xl overflow-hidden lg:sticky lg:top-24">
          <div className="p-4 border-b border-[#DCE4EE] space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-base font-semibold text-[#0F172A]">Mục lục Sổ tay</h2>
              <span className="text-xs text-[#475569] tabular-nums">
                Đã thuộc {masteredCount}/{lessons.length}
              </span>
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 text-[#475569] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm bài học, ghi chú..."
                className="w-full pl-9 pr-3 py-2 text-sm text-[#0F172A] bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
              />
            </div>

            {/* Segmented filter tabs */}
            <div className="grid grid-cols-3 gap-1 p-1 bg-[#F4F7FB] rounded-lg">
              {(
                [
                  {id: 'all', label: 'Tất cả'},
                  {id: 'pending', label: 'Chưa thuộc'},
                  {id: 'bookmarked', label: 'Đã ghim'},
                ] as {id: LessonFilter; label: string}[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                    filter === tab.id
                      ? 'bg-white text-[#1D4ED8] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[60vh] lg:max-h-[calc(100vh-280px)] overflow-y-auto divide-y divide-[#DCE4EE]">
            {sortedChapters.map((chapter) => {
              const chapterLessons = filteredLessons.filter(
                (l) => l.chapterId === chapter.id,
              );
              if (chapterLessons.length === 0 && searchQuery.trim()) return null;

              return (
                <div key={chapter.id} className="p-3">
                  <div className="flex items-center justify-between gap-2 px-2 py-1.5">
                    <h3 className="text-xs font-semibold text-[#475569] leading-snug">
                      {chapter.title}
                    </h3>
                    <button
                      type="button"
                      onClick={() => onOpenDocxImport(chapter.id)}
                      title="Thêm file .docx vào chương này"
                      aria-label={`Thêm file docx vào ${chapter.title}`}
                      className="p-1 text-[#475569] hover:text-[#1D4ED8] hover:bg-blue-50 rounded transition-colors shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {chapterLessons.length === 0 ? (
                    <p className="px-2 py-2 text-xs text-[#475569]">
                      Chưa có bài học phù hợp.
                    </p>
                  ) : (
                    <ul className="mt-1 space-y-1">
                      {chapterLessons.map((lesson) => {
                        const isSelected = activeLesson?.id === lesson.id;
                        return (
                          <li key={lesson.id}>
                            <button
                              type="button"
                              onClick={() => {
                                onSelectLesson(lesson.id);
                                setConfirmDeleteId(null);
                              }}
                              className={`w-full text-left px-3 py-2.5 rounded-lg transition-colors flex items-start justify-between gap-2 ${
                                isSelected
                                  ? 'bg-blue-50 text-[#1D4ED8] font-medium'
                                  : 'text-[#0F172A] hover:bg-[#F4F7FB]'
                              }`}
                            >
                              <span className="text-sm leading-snug line-clamp-2">
                                {lesson.title}
                              </span>
                              <span className="flex items-center gap-1 shrink-0 pt-0.5">
                                {lesson.bookmarked && (
                                  <Bookmark
                                    className="w-3.5 h-3.5 text-amber-600 fill-amber-500"
                                    aria-label="Đã ghim"
                                  />
                                )}
                                {lesson.mastered && (
                                  <CheckCircle2
                                    className="w-3.5 h-3.5 text-emerald-600"
                                    aria-label="Đã thuộc"
                                  />
                                )}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        {/* Right Main Reading Sheet */}
        <section className="lg:col-span-8 xl:col-span-9 space-y-6">
          {!activeLesson ? (
            <div className="bg-white border border-[#DCE4EE] rounded-xl p-10 text-center space-y-4">
              <FileText className="w-10 h-10 text-[#475569] mx-auto" aria-hidden="true" />
              <h2 className="text-lg font-semibold text-[#0F172A]">
                Chưa có bài học nào trong Sổ tay
              </h2>
              <p className="text-sm text-[#475569] max-w-md mx-auto">
                Hãy tải lên file Word (.docx) chứa lý thuyết, chuyên đề hoặc công thức Toán 12 để bắt đầu học tập.
              </p>
              <button
                type="button"
                onClick={() => onOpenDocxImport()}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Tải lên bài học .docx</span>
              </button>
            </div>
          ) : (
            <>
              {/* Lesson Header + Clean Metadata */}
              <div className="bg-white border border-[#DCE4EE] rounded-xl p-6 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#475569] mb-3">
                  <span>{activeChapter?.title ?? 'Chuyên đề Toán 12'}</span>
                  <span aria-hidden="true">·</span>
                  <span>Nguồn: {activeLesson.sourceFileName || 'Sổ tay biên soạn'}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    Cập nhật {new Date(activeLesson.updatedAt).toLocaleDateString('vi-VN')}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-3xl font-bold text-[#0F172A] tracking-tight text-balance">
                  {activeLesson.title}
                </h1>

                {/* Action bar */}
                <div className="mt-5 pt-5 border-t border-[#DCE4EE] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateLesson(activeLesson.id, {
                          mastered: !activeLesson.mastered,
                        })
                      }
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                        activeLesson.mastered
                          ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                          : 'bg-white border-[#DCE4EE] text-[#0F172A] hover:bg-[#F4F7FB]'
                      }`}
                    >
                      <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                      <span>{activeLesson.mastered ? 'Đã thuộc bài' : 'Đánh dấu đã thuộc'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onUpdateLesson(activeLesson.id, {
                          bookmarked: !activeLesson.bookmarked,
                        })
                      }
                      className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                        activeLesson.bookmarked
                          ? 'bg-amber-50 border-amber-200 text-amber-800'
                          : 'bg-white border-[#DCE4EE] text-[#0F172A] hover:bg-[#F4F7FB]'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" aria-hidden="true" />
                      <span>{activeLesson.bookmarked ? 'Đã ghim xem lại' : 'Ghim xem lại'}</span>
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {activeChapter && (
                      <button
                        type="button"
                        onClick={() => onPracticeChapter(activeChapter.id)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Ôn tập chương này</span>
                        <ChevronRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    )}

                    {confirmDeleteId === activeLesson.id ? (
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            onDeleteLesson(activeLesson.id);
                            setConfirmDeleteId(null);
                          }}
                          className="px-3 py-2 text-xs font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg whitespace-nowrap"
                        >
                          Xác nhận xóa
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="px-2.5 py-2 text-xs font-medium text-[#475569] hover:bg-[#F4F7FB] rounded-lg"
                        >
                          Hủy
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(activeLesson.id)}
                        aria-label="Xóa bài học này"
                        className="p-2 text-[#475569] hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Notebook Lesson Body */}
                <div className="mt-8 max-w-3xl">
                  <MathHtml
                    content={activeLesson.contentHtml}
                    mode="html"
                    className="notebook-prose"
                  />
                </div>
              </div>

              {/* Personal Study Note */}
              <div className="bg-white border border-[#DCE4EE] rounded-xl p-6 sm:p-8">
                <div className="flex items-center justify-between gap-4 mb-3">
                  <div className="flex items-center gap-2">
                    <NotebookPen className="w-4 h-4 text-[#1D4ED8]" aria-hidden="true" />
                    <h2 className="text-base font-semibold text-[#0F172A]">
                      Ghi chú cá nhân cho bài học này
                    </h2>
                  </div>
                  <span className="text-xs text-[#475569]">
                    {noteSavedFeedback ? 'Đã lưu tự động' : 'Lưu trực tiếp trên máy'}
                  </span>
                </div>
                <textarea
                  value={activeLesson.personalNote}
                  onChange={(e) => handleNoteChange(e.target.value)}
                  rows={4}
                  placeholder="Ghi lại mẹo giải nhanh, lưu ý điều kiện xác định hoặc công thức hay quên..."
                  className="w-full px-4 py-3 text-sm text-[#0F172A] bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg focus:outline-none focus:bg-white focus:border-[#1D4ED8] leading-relaxed"
                />
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
