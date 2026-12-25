import {LogOut, User, Users, X} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {
  QuizAttemptSummary,
  StudentProfile,
  VisitStats,
} from '../types/notebook';

interface StudentAccountModalProps {
  isOpen: boolean;
  students: StudentProfile[];
  activeStudent: StudentProfile | null;
  attempts: QuizAttemptSummary[];
  visitStats: VisitStats;
  onClose: () => void;
  onLogin: (name: string, className: string) => void;
  onSwitchStudent: (studentId: string) => void;
  onLogout: () => void;
}

export function StudentAccountModal({
  isOpen,
  students,
  activeStudent,
  attempts,
  visitStats,
  onClose,
  onLogin,
  onSwitchStudent,
  onLogout,
}: StudentAccountModalProps) {
  const [name, setName] = useState('');
  const [className, setClassName] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanClass = className.trim();
    if (!cleanName) {
      setError('Vui lòng nhập họ và tên học sinh.');
      return;
    }
    if (!cleanClass) {
      setError('Vui lòng nhập lớp học (ví dụ: 12A1).');
      return;
    }
    setError('');
    onLogin(cleanName, cleanClass);
    setName('');
    setClassName('');
    onClose();
  };

  const sortedStudents = [...students].sort(
    (a, b) => b.lastLoginAt - a.lastLoginAt,
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[1px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="student-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-[#DCE4EE] rounded-xl shadow-xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#DCE4EE] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-[#1D4ED8]" aria-hidden="true" />
            <h2
              id="student-modal-title"
              className="text-lg font-bold text-[#0F172A]"
            >
              Tài khoản học sinh
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại"
            className="p-1.5 text-[#475569] hover:text-[#0F172A] hover:bg-[#F4F7FB] rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 overflow-y-auto">
          {/* Compact local stats summary */}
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

          {/* Current logged-in student */}
          {activeStudent && (
            <div className="p-4 border border-[#DCE4EE] rounded-lg bg-blue-50/50 flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-[#475569]">Đang đăng nhập</p>
                <p className="text-base font-semibold text-[#0F172A] truncate">
                  {activeStudent.name} — {activeStudent.className}
                </p>
                <p className="text-xs text-[#475569] tabular-nums mt-0.5">
                  Số lần đăng nhập: {activeStudent.loginCount} · Số bài đã làm:{' '}
                  {attempts.filter((a) => a.studentId === activeStudent.id).length}
                </p>
              </div>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#0F172A] bg-white border border-[#DCE4EE] hover:bg-[#F4F7FB] rounded-lg transition-colors shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Đăng xuất</span>
              </button>
            </div>
          )}

          {/* Sign-in / Register Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <h3 className="text-sm font-semibold text-[#0F172A]">
              {activeStudent ? 'Đăng nhập học sinh khác' : 'Đăng nhập để lưu kết quả làm bài'}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="sm:col-span-2">
                <label
                  htmlFor="student-name-input"
                  className="block text-xs font-medium text-[#475569] mb-1"
                >
                  Họ và tên học sinh
                </label>
                <input
                  id="student-name-input"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Minh An"
                  className="w-full px-3.5 py-2 text-sm text-[#0F172A] bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
                />
              </div>

              <div>
                <label
                  htmlFor="student-class-input"
                  className="block text-xs font-medium text-[#475569] mb-1"
                >
                  Lớp
                </label>
                <input
                  id="student-class-input"
                  type="text"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="12A1"
                  className="w-full px-3.5 py-2 text-sm text-[#0F172A] bg-[#F4F7FB] border border-[#DCE4EE] rounded-lg focus:outline-none focus:bg-white focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-600" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors"
            >
              Đăng nhập / Tạo hồ sơ học sinh
            </button>
          </form>

          {/* Previously logged-in students on this device */}
          {sortedStudents.length > 0 && (
            <div className="space-y-2.5">
              <div className="flex items-center gap-2 text-sm font-semibold text-[#0F172A]">
                <Users className="w-4 h-4 text-[#475569]" aria-hidden="true" />
                <span>Danh sách học sinh đã lưu trên thiết bị</span>
              </div>
              <div className="divide-y divide-[#DCE4EE] border border-[#DCE4EE] rounded-lg max-h-48 overflow-y-auto">
                {sortedStudents.map((st) => {
                  const stAttempts = attempts.filter((a) => a.studentId === st.id);
                  const avgScore =
                    stAttempts.length > 0
                      ? stAttempts.reduce((sum, a) => sum + a.scoreTen, 0) /
                        stAttempts.length
                      : null;
                  const isCurrent = activeStudent?.id === st.id;

                  return (
                    <div
                      key={st.id}
                      className="px-3.5 py-2.5 flex items-center justify-between gap-3 text-sm bg-white"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-[#0F172A] truncate">
                          {st.name} <span className="text-[#475569]">({st.className})</span>
                        </p>
                        <p className="text-xs text-[#475569] tabular-nums">
                          {stAttempts.length} bài làm
                          {avgScore !== null ? ` · TB ${avgScore.toFixed(1)} đ` : ''}
                          {' · '}
                          {st.loginCount} lượt đăng nhập
                        </p>
                      </div>
                      {isCurrent ? (
                        <span className="text-xs font-medium text-[#1D4ED8] shrink-0">
                          Đang chọn
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            onSwitchStudent(st.id);
                            onClose();
                          }}
                          className="px-2.5 py-1 text-xs font-medium text-[#1D4ED8] bg-blue-50 hover:bg-blue-100 rounded-md transition-colors shrink-0"
                        >
                          Chọn
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <p className="text-xs text-[#475569] leading-relaxed border-t border-[#DCE4EE] pt-3">
            Lưu ý: Dữ liệu đăng nhập, số lượt truy cập và lịch sử làm bài hiện được lưu cục bộ trên trình duyệt của thiết bị này.
          </p>
        </div>
      </div>
    </div>
  );
}
