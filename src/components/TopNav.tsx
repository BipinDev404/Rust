import { useState } from 'react';
import { Menu, X } from 'lucide-react';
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

export function TopNav({
  activeTab,
  onSelectTab,
  onContinueLearning,
  appearance,
  hasStarted = false,
}: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const ctaLabel = hasStarted ? 'Continue Learning' : 'Start Learning';
  const isDarkChrome = appearance !== 'porcelain';

  const headerBg = isDarkChrome
    ? 'bg-[#09090B]/90 border-white/10 text-white'
    : 'bg-[#FBFBFD]/90 border-zinc-200/90 text-zinc-950';

  const ctaClasses = isDarkChrome
    ? 'bg-white text-zinc-950 hover:bg-zinc-200 focus-visible:outline-white'
    : 'bg-zinc-950 text-white hover:bg-zinc-800 focus-visible:outline-zinc-950';

  const handleNavClick = (tab: AppTab) => {
    onSelectTab(tab);
    setMobileOpen(false);
  };

  return (
    <header className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors duration-150 ${headerBg}`}>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('dashboard')}
          className="text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          RustCraft
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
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

        {/* Zone 3: Single primary action (+ mobile menu trigger on small screens) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onContinueLearning}
            className={`hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${ctaClasses}`}
          >
            {ctaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              isDarkChrome
                ? 'border-white/15 text-zinc-200 hover:bg-white/10'
                : 'border-zinc-200 text-zinc-800 hover:bg-zinc-100'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-5 py-4 ${
            isDarkChrome ? 'border-white/10 bg-[#0D0D10]' : 'border-zinc-200 bg-white'
          }`}
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`flex min-h-11 items-center justify-between rounded-lg px-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? isDarkChrome
                        ? 'bg-white/10 text-white'
                        : 'bg-zinc-100 text-zinc-950'
                      : isDarkChrome
                        ? 'text-zinc-400 hover:text-white'
                        : 'text-zinc-600 hover:text-zinc-950'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-normal opacity-75">Active</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onContinueLearning();
              }}
              className={`mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${ctaClasses}`}
            >
              {ctaLabel}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
