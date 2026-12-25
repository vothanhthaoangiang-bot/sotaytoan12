import {Upload, User} from 'lucide-react';
import {AppView, StudentProfile} from '../types/notebook';

interface TopNavProps {
  activeView: AppView;
  activeStudent: StudentProfile | null;
  onSelectView: (view: AppView) => void;
  onOpenDocxImport: () => void;
  onOpenAccount: () => void;
}

const NAV_ITEMS: {id: AppView; label: string}[] = [
  {id: 'study', label: 'Học tập'},
  {id: 'quiz', label: 'Ôn tập & Kiểm tra'},
];

export function TopNav({
  activeView,
  activeStudent,
  onSelectView,
  onOpenDocxImport,
  onOpenAccount,
}: TopNavProps) {
  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#DCE4EE]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-line Brand Title */}
        <button
          type="button"
          onClick={() => onSelectView('study')}
          className="text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 hover:text-[#1D4ED8] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded"
        >
          Sổ Tay Toán 12
        </button>

        {/* Zone 2: Concise single-line nav links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectView(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] rounded ${
                  isActive
                    ? 'text-[#1D4ED8]'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[13px] h-0.5 bg-[#1D4ED8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Student Account + Primary CTA */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenAccount}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#0F172A] bg-white border border-[#DCE4EE] hover:bg-[#F4F7FB] hover:border-[#1D4ED8] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <User className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
            <span className="max-w-[140px] truncate">
              {activeStudent
                ? `${activeStudent.name} (${activeStudent.className})`
                : 'Đăng nhập'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenDocxImport}
            className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-sm font-medium text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Upload className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">Tải lên .docx</span>
          </button>
        </div>
      </div>

      {/* Compact mobile nav bar */}
      <nav
        aria-label="Điều hướng di động"
        className="md:hidden border-t border-[#DCE4EE] px-3 py-1.5 flex items-center gap-1 overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectView(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'bg-blue-50 text-[#1D4ED8]'
                  : 'text-[#475569] hover:bg-[#F4F7FB] hover:text-[#0F172A]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
