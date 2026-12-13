import {FileText, Plus, Upload, X} from 'lucide-react';
import React, {useEffect, useRef, useState} from 'react';
import {Chapter, Lesson} from '../types/notebook';
import {ParsedDocxLesson, parseDocxToLesson} from '../utils/docxParser';
import {MathHtml} from './MathHtml';

interface DocxImportModalProps {
  isOpen: boolean;
  chapters: Chapter[];
  defaultChapterId: string;
  onClose: () => void;
  onSaveLessons: (
    newLessons: Omit<Lesson, 'id' | 'createdAt' | 'updatedAt'>[],
    newChapter?: Chapter,
  ) => void;
}

interface DraftLessonItem {
  id: string;
  title: string;
  parsed: ParsedDocxLesson;
}

export function DocxImportModal({
  isOpen,
  chapters,
  defaultChapterId,
  onClose,
  onSaveLessons,
}: DocxImportModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedChapterId, setSelectedChapterId] = useState<string>(
    defaultChapterId || chapters[0]?.id || '',
  );
  const [creatingNewChapter, setCreatingNewChapter] = useState(false);
  const [newChapterTitle, setNewChapterTitle] = useState('');
  const [drafts, setDrafts] = useState<DraftLessonItem[]>([]);
  const [activePreviewIdx, setActivePreviewIdx] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSelectedChapterId(defaultChapterId || chapters[0]?.id || '');
    }
  }, [isOpen, defaultChapterId, chapters]);

  if (!isOpen) return null;

  const processFiles = async (files: FileList | File[]) => {
    setErrorMsg(null);
    const docxFiles = Array.from(files).filter((f) =>
      f.name.toLowerCase().endsWith('.docx'),
    );
    if (docxFiles.length === 0) {
      setErrorMsg('Vui lòng chọn tệp có định dạng .docx (Microsoft Word).');
      return;
    }

    setIsLoading(true);
    try {
      const results: DraftLessonItem[] = [];
      for (const file of docxFiles) {
        const parsed = await parseDocxToLesson(file);
        results.push({
          id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          title: parsed.suggestedTitle,
          parsed,
        });
      }
      setDrafts((prev) => [...prev, ...results]);
      setActivePreviewIdx(0);
    } catch {
      setErrorMsg('Không thể đọc file .docx. Hãy đảm bảo tệp không bị hỏng hoặc đặt mật khẩu.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      void processFiles(e.dataTransfer.files);
    }
  };

  const handleSave = () => {
    if (drafts.length === 0) return;

    let targetChapterId = selectedChapterId || chapters[0]?.id || 'ch-custom';
    let createdChapter: Chapter | undefined;

    if (creatingNewChapter && newChapterTitle.trim()) {
      const chId = `ch-${Date.now()}`;
      createdChapter = {
        id: chId,
        title: newChapterTitle.trim(),
        order: chapters.length + 1,
        description: 'Chuyên đề tự thêm từ tài liệu .docx',
      };
      targetChapterId = chId;
    }

    const lessonsToSave = drafts.map((d) => ({
      chapterId: targetChapterId,
      title: d.title.trim() || d.parsed.suggestedTitle,
      contentHtml: d.parsed.contentHtml,
      sourceFileName: d.parsed.sourceFileName,
      personalNote: '',
      mastered: false,
      bookmarked: false,
    }));

    onSaveLessons(lessonsToSave, createdChapter);
    setDrafts([]);
    setNewChapterTitle('');
    setCreatingNewChapter(false);
    setErrorMsg(null);
    onClose();
  };

  const activeDraft = drafts[activePreviewIdx];

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="docx-import-title"
    >
      <div className="bg-white border border-[#DCE4EE] rounded-xl shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-[#DCE4EE] flex items-center justify-between gap-4">
          <div>
            <h2 id="docx-import-title" className="text-lg font-semibold text-[#0F172A]">
              Nhập bài học từ file Word (.docx)
            </h2>
            <p className="text-sm text-[#475569]">
              Giữ nguyên tiêu đề, bảng biểu, hình ảnh minh họa và công thức LaTeX ($...$).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ"
            className="p-2 text-[#475569] hover:text-[#0F172A] hover:bg-[#F4F7FB] rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {/* Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-6 text-center transition-colors ${
              isDragging
                ? 'border-[#1D4ED8] bg-blue-50'
                : 'border-[#DCE4EE] bg-[#F4F7FB] hover:border-[#1D4ED8]/50'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".docx"
              multiple
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.length) {
                  void processFiles(e.target.files);
                  e.target.value = '';
                }
              }}
            />
            <Upload className="w-8 h-8 text-[#1D4ED8] mx-auto mb-2" aria-hidden="true" />
            <p className="text-sm font-medium text-[#0F172A]">
              Kéo thả một hoặc nhiều tệp .docx vào đây
            </p>
            <p className="text-xs text-[#475569] mt-1 mb-4">
              Mọi xử lý diễn ra trực tiếp trên trình duyệt, không cần kết nối máy chủ.
            </p>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isLoading}
              className="px-4 py-2 text-sm font-medium text-[#1D4ED8] bg-white border border-[#DCE4EE] hover:bg-blue-50 rounded-lg transition-colors"
            >
              {isLoading ? 'Đang đọc tài liệu...' : 'Chọn tệp .docx từ máy'}
            </button>
          </div>

          {errorMsg && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-sm text-red-700">
              {errorMsg}
            </div>
          )}

          {/* Chapter assignment */}
          {drafts.length > 0 && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
                <div>
                  <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
                    Lưu vào chương / chuyên đề
                  </label>
                  {!creatingNewChapter ? (
                    <div className="flex gap-2">
                      <select
                        value={selectedChapterId}
                        onChange={(e) => setSelectedChapterId(e.target.value)}
                        className="flex-1 px-3 py-2 text-sm text-[#0F172A] bg-white border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                      >
                        {chapters.map((ch) => (
                          <option key={ch.id} value={ch.id}>
                            {ch.title}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => setCreatingNewChapter(true)}
                        className="inline-flex items-center gap-1 px-3 py-2 text-sm font-medium text-[#0F172A] bg-[#F4F7FB] border border-[#DCE4EE] hover:bg-blue-50 rounded-lg whitespace-nowrap shrink-0"
                      >
                        <Plus className="w-4 h-4" aria-hidden="true" />
                        <span>Chương mới</span>
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={newChapterTitle}
                        onChange={(e) => setNewChapterTitle(e.target.value)}
                        placeholder="Ví dụ: Chương 5. Số phức & Ôn tổng hợp"
                        className="flex-1 px-3 py-2 text-sm text-[#0F172A] bg-white border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                      />
                      <button
                        type="button"
                        onClick={() => setCreatingNewChapter(false)}
                        className="px-3 py-2 text-sm text-[#475569] hover:text-[#0F172A] bg-[#F4F7FB] rounded-lg whitespace-nowrap shrink-0"
                      >
                        Hủy
                      </button>
                    </div>
                  )}
                </div>

                {activeDraft && (
                  <div>
                    <label className="block text-sm font-medium text-[#0F172A] mb-1.5">
                      Tên bài học ({activePreviewIdx + 1}/{drafts.length})
                    </label>
                    <input
                      type="text"
                      value={activeDraft.title}
                      onChange={(e) => {
                        const val = e.target.value;
                        setDrafts((prev) =>
                          prev.map((item, idx) =>
                            idx === activePreviewIdx ? {...item, title: val} : item,
                          ),
                        );
                      }}
                      className="w-full px-3 py-2 text-sm text-[#0F172A] bg-white border border-[#DCE4EE] rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                    />
                  </div>
                )}
              </div>

              {/* File list selector when multiple files */}
              {drafts.length > 1 && (
                <div className="flex flex-wrap gap-2">
                  {drafts.map((d, idx) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => setActivePreviewIdx(idx)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                        idx === activePreviewIdx
                          ? 'bg-blue-50 border-[#1D4ED8] text-[#1D4ED8]'
                          : 'bg-white border-[#DCE4EE] text-[#475569] hover:bg-[#F4F7FB]'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="truncate max-w-[180px]">{d.parsed.sourceFileName}</span>
                    </button>
                  ))}
                </div>
              )}

              {/* Live preview */}
              {activeDraft && (
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-medium text-[#475569]">
                      Xem trước nội dung bài học
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setDrafts((prev) => prev.filter((_, i) => i !== activePreviewIdx));
                        setActivePreviewIdx(0);
                      }}
                      className="text-xs text-red-600 hover:text-red-700 font-medium"
                    >
                      Bỏ tệp này
                    </button>
                  </div>
                  <div className="border border-[#DCE4EE] rounded-xl p-6 bg-white max-h-[340px] overflow-y-auto">
                    <MathHtml
                      content={activeDraft.parsed.contentHtml}
                      mode="html"
                      className="notebook-prose"
                    />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-[#DCE4EE] bg-[#F4F7FB] flex items-center justify-between gap-4">
          <span className="text-xs text-[#475569] tabular-nums">
            {drafts.length > 0
              ? `Sẵn sàng lưu ${drafts.length} bài học vào Sổ tay`
              : 'Chưa có tệp nào được chọn'}
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-[#0F172A] bg-white border border-[#DCE4EE] hover:bg-slate-50 rounded-lg transition-colors"
            >
              Đóng
            </button>
            <button
              type="button"
              onClick={handleSave}
              disabled={drafts.length === 0}
              className="px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:opacity-50 disabled:cursor-not-allowed rounded-lg transition-colors"
            >
              Lưu vào Sổ tay
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
