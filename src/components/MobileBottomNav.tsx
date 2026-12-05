import { BookOpen, CheckCircle2, Code2, FileText, Home } from 'lucide-react';
import type { AppearanceMode, AppTab } from '../types/rust';

interface MobileBottomNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  appearance: AppearanceMode;
}

const MOBILE_TABS: Array<{
  id: AppTab;
  label: string;
  Icon: typeof Home;
}> = [
  { id: 'dashboard', label: 'Home', Icon: Home },
  { id: 'lessons', label: 'Lessons', Icon: BookOpen },
  { id: 'challenges', label: 'Code', Icon: Code2 },
  { id: 'quizzes', label: 'Quizzes', Icon: CheckCircle2 },
  { id: 'articles', label: 'Articles', Icon: FileText },
];

export function MobileBottomNav({
  activeTab,
  onSelectTab,
  appearance,
}: MobileBottomNavProps) {
  const isDarkChrome = appearance !== 'porcelain';

  const barSurface = isDarkChrome
    ? 'bg-[#09090B]/92 border-white/10'
    : 'bg-[#FBFBFD]/92 border-zinc-200/90';

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className={`fixed bottom-0 inset-x-0 z-40 border-t backdrop-blur-xl pb-safe md:hidden ${barSurface}`}
    >
      <div className="mx-auto grid h-16 max-w-lg grid-cols-5 items-stretch px-1">
        {MOBILE_TABS.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl transition-colors duration-150 cursor-pointer active:scale-95 ${
                isActive
                  ? isDarkChrome
                    ? 'text-[#F08250]'
                    : 'text-[#C85322]'
                  : isDarkChrome
                    ? 'text-zinc-400 hover:text-zinc-200'
                    : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 h-[2px] w-7 rounded-full transition-opacity duration-150 ${
                  isDarkChrome ? 'bg-[#F08250]' : 'bg-[#C85322]'
                } ${isActive ? 'opacity-100' : 'opacity-0'}`}
              />
              <Icon
                className="h-5 w-5 shrink-0"
                strokeWidth={isActive ? 2.25 : 1.75}
              />
              <span className="text-[10px] font-medium leading-none tracking-tight">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
