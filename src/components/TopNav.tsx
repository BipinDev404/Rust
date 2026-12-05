import type { AppearanceMode, AppTab } from '../types/rust';

interface TopNavProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  onContinueLearning: () => void;
  appearance: AppearanceMode;
  hasStarted?: boolean;
}

const NAV_ITEMS: Array<{ id: AppTab; label: string }> = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'challenges', label: 'Challenges' },
  { id: 'quizzes', label: 'Quizzes' },
  { id: 'articles', label: 'Articles' },
];

const MOBILE_TITLES: Record<AppTab, string> = {
  dashboard: 'Home',
  lessons: 'Lessons',
  challenges: 'Challenges',
  quizzes: 'Quizzes',
  articles: 'Articles',
};

export function TopNav({
  activeTab,
  onSelectTab,
  onContinueLearning,
  appearance,
  hasStarted = false,
}: TopNavProps) {
  const ctaLabel = hasStarted ? 'Continue Learning' : 'Start Learning';
  const mobileCtaLabel = hasStarted ? 'Resume' : 'Start';
  const isDarkChrome = appearance !== 'porcelain';

  const headerBg = isDarkChrome
    ? 'bg-[#09090B]/90 border-white/10 text-white'
    : 'bg-[#FBFBFD]/90 border-zinc-200/90 text-zinc-950';

  const ctaClasses = isDarkChrome
    ? 'bg-white text-zinc-950 hover:bg-zinc-200 focus-visible:outline-white'
    : 'bg-zinc-950 text-white hover:bg-zinc-800 focus-visible:outline-zinc-950';

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-150 ${headerBg}`}>
      <div className="mx-auto flex h-13 md:h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('dashboard')}
          className="flex min-h-[44px] items-center text-base md:text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Rust
        </button>

        {/* Mobile Active Section Title (Native App Bar Center Slot) */}
        <span
          className={`md:hidden text-xs font-medium tracking-tight truncate ${
            isDarkChrome ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          {activeTab === 'dashboard' ? 'Learning Studio' : MOBILE_TITLES[activeTab]}
        </span>

        {/* Zone 2: Desktop 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? isDarkChrome
                      ? 'text-white'
                      : 'text-zinc-950'
                    : isDarkChrome
                      ? 'text-zinc-400 hover:text-white'
                      : 'text-zinc-500 hover:text-zinc-950'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-[21px] h-[2px] transition-opacity duration-150 ${
                    isDarkChrome ? 'bg-white' : 'bg-zinc-950'
                  } ${isActive ? 'opacity-100' : 'opacity-0'}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action (compact on phone, full on desktop) */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onContinueLearning}
            className={`inline-flex min-h-[36px] md:min-h-0 items-center justify-center rounded-lg px-3.5 md:px-4 py-1.5 md:py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${ctaClasses}`}
          >
            <span className="md:hidden">{mobileCtaLabel}</span>
            <span className="hidden md:inline">{ctaLabel}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
