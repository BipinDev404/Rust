import { useState } from 'react';
import { ArrowRight, Award, Check, Flame, RotateCcw } from 'lucide-react';
import type { AppearanceMode, AppTab, RustModule, UserProgress } from '../types/rust';
import { HERO_ARCHITECTURE_IMAGE } from '../data/articles';
import { RUST_CHALLENGES } from '../data/challenges';
import {
  calculateLongestStreak,
  calculateQuizAccuracy,
  calculateStreak,
  computeAchievements,
  getModuleCompletion,
  getRankInfo,
  getRecentDateKeys,
} from '../utils/progressEngine';
import { getThemeTokens } from '../utils/themeTokens';
import { InlineCodeText, stripBackticks } from './InlineCodeText';

interface DashboardViewProps {
  progress: UserProgress;
  modules: RustModule[];
  onChangeAppearance: (mode: AppearanceMode) => void;
  onResetProgress: () => void;
  onOpenLesson: (lessonId: string) => void;
  onNavigateTab: (tab: AppTab) => void;
}

const APPEARANCE_OPTIONS: Array<{ id: AppearanceMode; label: string }> = [
  { id: 'obsidian', label: 'Obsidian' },
  { id: 'contrast', label: 'Dark / White Split' },
  { id: 'porcelain', label: 'Minimal White' },
];

export function DashboardView({
  progress,
  modules,
  onChangeAppearance,
  onResetProgress,
  onOpenLesson,
  onNavigateTab,
}: DashboardViewProps) {
  const [selectedDayKey, setSelectedDayKey] = useState<string | null>(null);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const tokens = getThemeTokens(progress.appearance);
  const isDarkPage = progress.appearance !== 'porcelain';
  const pageTitleText = isDarkPage ? 'text-white' : 'text-zinc-950';
  const pageMutedText = isDarkPage ? 'text-zinc-400' : 'text-zinc-600';

  const currentStreak = calculateStreak(progress.dailyActivity);
  const longestStreak = calculateLongestStreak(progress.dailyActivity);
  const rank = getRankInfo(progress.totalXp);
  const quizAccuracy = calculateQuizAccuracy(progress.quizAttempts);
  const achievements = computeAchievements(progress, modules);

  const allLessons = modules.flatMap((m) => m.lessons);
  const nextLesson =
    allLessons.find((l) => !progress.completedLessonIds.includes(l.id)) ?? allLessons[0];
  const nextModule = modules.find((m) => m.id === nextLesson.moduleId) ?? modules[0];

  const completedModulesCount = modules.filter(
    (m) => getModuleCompletion(m, progress.completedLessonIds).isComplete
  ).length;

  const recent28Days = getRecentDateKeys(28);
  const recent7Days = recent28Days.slice(-7);
  const maxDailyXp = Math.max(
    120,
    ...recent7Days.map((key) => progress.dailyActivity[key] ?? 0)
  );

  const activeDayKey = selectedDayKey ?? recent28Days[recent28Days.length - 1];
  const activeDayXp = progress.dailyActivity[activeDayKey] ?? 0;

  const formatShortDay = (key: string) => {
    const date = new Date(`${key}T12:00:00`);
    return date.toLocaleDateString('en-US', { weekday: 'short' });
  };

  const formatFullDate = (key: string) => {
    const date = new Date(`${key}T12:00:00`);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getHeatmapShade = (xp: number) => {
    const isLightSurface = progress.appearance !== 'obsidian';
    if (xp === 0) return isLightSurface ? 'bg-zinc-200/80' : 'bg-white/8';
    if (xp < 50) return isLightSurface ? 'bg-zinc-400' : 'bg-zinc-500';
    if (xp < 100) return isLightSurface ? 'bg-zinc-700' : 'bg-zinc-300';
    return 'bg-[#E86F38]';
  };

  return (
    <div className="space-y-6 pb-12 sm:space-y-10 sm:pb-16">
      {/* Workspace Appearance Toolbar */}
      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4 sm:pt-2">
        <div>
          <p className={`text-xs font-medium ${pageMutedText}`}>
            Rust Learning Studio · Level {rank.level} · {rank.title}
          </p>
        </div>

        <div
          role="group"
          aria-label="Theme appearance switcher"
          className={`no-scrollbar inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-xl p-1 ${tokens.segmentTrack}`}
        >
          {APPEARANCE_OPTIONS.map((opt) => {
            const active = progress.appearance === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChangeAppearance(opt.id)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? tokens.segmentActive : tokens.segmentInactive
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero Spotlight: 2-Column Stretched Apple Keynote Composition */}
      <section
        aria-label="Learning spotlight"
        className={`grid overflow-hidden rounded-2xl border lg:grid-cols-12 items-stretch ${tokens.spotlightSurface} ${tokens.spotlightBorder}`}
      >
        <div className="flex flex-col justify-between p-5 sm:p-10 lg:col-span-7">
          <div>
            <p className="text-xs font-medium text-[#F08250]">
              {progress.completedLessonIds.length === 0 ? 'Start Here' : 'Up Next'} · Module{' '}
              {nextModule.number} · {nextLesson.durationMin} min
            </p>
            <h1 className="mt-2.5 max-w-xl text-2xl font-semibold tracking-tight text-white sm:mt-3 sm:text-[2.5rem] sm:leading-[1.12]">
              Master Rust from Hello, World to fearless systems code.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:mt-4 sm:text-[15px]">
              {progress.completedLessonIds.length === 0 ? 'Begin with' : 'Continue with'}{' '}
              <strong className="font-medium text-white">{stripBackticks(nextLesson.title)}</strong>{' '}
              — <InlineCodeText text={nextLesson.summary} />
            </p>
          </div>

          <div className="mt-8 space-y-5">
            {/* Rank XP Progress Bar */}
            <div className="max-w-md">
              <div className="flex items-baseline justify-between text-xs text-zinc-300">
                <span className="font-medium text-white">{rank.title}</span>
                <span className="font-mono tabular-nums text-zinc-400">
                  {progress.totalXp} / {rank.nextXp} XP
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/15">
                <div
                  className="h-full rounded-full bg-white transition-all duration-300"
                  style={{ width: `${Math.max(progress.totalXp > 0 ? 4 : 0, rank.progressPercent)}%` }}
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenLesson(nextLesson.id)}
                className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>
                  {progress.completedLessonIds.length === 0 ? 'Start First Lesson' : 'Resume Lesson'}
                </span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('challenges')}
                className="inline-flex h-11 items-center rounded-xl border border-white/15 px-4 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/10 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
              >
                Practice Challenges
              </button>
            </div>
          </div>
        </div>

        <div className="relative min-h-[240px] lg:col-span-5 lg:min-h-full bg-[#0D0D10]">
          {!heroImgFailed ? (
            <img
              src={HERO_ARCHITECTURE_IMAGE}
              alt="Precision-machined obsidian titanium and matte white ceramic interlocking blocks representing Rust memory architecture"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-zinc-900 to-black p-8 text-center">
              <span className="font-mono text-sm text-zinc-400">Rust Architecture</span>
            </div>
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent lg:bg-gradient-to-r lg:from-[#121215]/70 lg:via-transparent lg:to-transparent"
          />
          <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between text-xs text-zinc-200">
            <span className="font-medium">
              {progress.completedLessonIds.length} of {allLessons.length} lessons completed
            </span>
            <span className="font-mono tabular-nums text-zinc-300">
              {progress.completedChallengeIds.length} / {RUST_CHALLENGES.length} challenges
            </span>
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Tabular KPI Strip (Crisp 2x2 on Phone, 4-Column on Desktop) */}
      <section
        aria-label="Learning progress metrics"
        className={`grid grid-cols-2 overflow-hidden rounded-2xl border lg:grid-cols-4 ${tokens.surface} ${tokens.border}`}
      >
        <div className={`border-b border-r p-4 sm:p-6 lg:border-b-0 ${tokens.border}`}>
          <p className={`text-xs font-medium ${tokens.textMuted}`}>Current Streak</p>
          <p className={`mt-1.5 font-mono text-2xl font-semibold tabular-nums sm:mt-2 sm:text-3xl ${tokens.textPrimary}`}>
            {currentStreak}
            <span className={`ml-1 font-sans text-xs font-normal sm:ml-1.5 sm:text-sm ${tokens.textMuted}`}>
              {currentStreak === 1 ? 'day' : 'days'}
            </span>
          </p>
          <p className={`mt-1.5 text-[11px] sm:mt-2 sm:text-xs ${tokens.textMuted}`}>
            Longest · {longestStreak} {longestStreak === 1 ? 'day' : 'days'}
          </p>
        </div>

        <div className={`border-b p-4 sm:p-6 lg:border-b-0 lg:border-r ${tokens.border}`}>
          <p className={`text-xs font-medium ${tokens.textMuted}`}>Experience Points</p>
          <p className={`mt-1.5 font-mono text-2xl font-semibold tabular-nums sm:mt-2 sm:text-3xl ${tokens.textPrimary}`}>
            {progress.totalXp.toLocaleString()}
            <span className={`ml-1 font-sans text-xs font-normal sm:ml-1.5 sm:text-sm ${tokens.textMuted}`}>XP</span>
          </p>
          <p className={`mt-1.5 truncate text-[11px] sm:mt-2 sm:text-xs ${tokens.accentText}`}>
            Lv.{rank.level} · {rank.title}
          </p>
        </div>

        <div className={`border-r p-4 sm:p-6 ${tokens.border}`}>
          <p className={`text-xs font-medium ${tokens.textMuted}`}>Modules</p>
          <p className={`mt-1.5 font-mono text-2xl font-semibold tabular-nums sm:mt-2 sm:text-3xl ${tokens.textPrimary}`}>
            {completedModulesCount}
            <span className={`font-sans text-sm font-normal sm:text-base ${tokens.textMuted}`}>
              {' '}/ {modules.length}
            </span>
          </p>
          <p className={`mt-1.5 text-[11px] sm:mt-2 sm:text-xs ${tokens.textMuted}`}>
            {progress.completedLessonIds.length} lessons · {progress.readArticleIds.length} read
          </p>
        </div>

        <div className="p-4 sm:p-6">
          <p className={`text-xs font-medium ${tokens.textMuted}`}>Quiz Accuracy</p>
          <p className={`mt-1.5 font-mono text-2xl font-semibold tabular-nums sm:mt-2 sm:text-3xl ${tokens.textPrimary}`}>
            {progress.quizAttempts.length > 0 ? `${quizAccuracy}%` : '—'}
          </p>
          <p className={`mt-1.5 text-[11px] sm:mt-2 sm:text-xs ${tokens.textMuted}`}>
            {progress.quizAttempts.length}{' '}
            {progress.quizAttempts.length === 1 ? 'quiz logged' : 'quizzes logged'}
          </p>
        </div>
      </section>

      {/* Streak Activity Heatmap & Weekly XP Velocity */}
      <section className="grid gap-6 lg:grid-cols-12">
        <div className={`rounded-2xl border p-6 sm:p-7 lg:col-span-7 ${tokens.surface} ${tokens.border}`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <h2 className={`text-lg font-semibold ${tokens.textPrimary}`}>
                Learning Streak Activity
              </h2>
              <p className={`mt-1 text-xs ${tokens.textMuted}`}>
                Last 28 days · Select any square to inspect daily XP
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-medium">
              <Flame className={`h-4 w-4 ${tokens.accentText}`} />
              <span className={`font-mono tabular-nums ${tokens.textPrimary}`}>
                {formatFullDate(activeDayKey)}: {activeDayXp} XP
              </span>
            </div>
          </div>

          <div
            className="mt-6 grid grid-cols-7 gap-2"
            role="grid"
            aria-label="28-day learning activity grid"
          >
            {recent28Days.map((key) => {
              const xp = progress.dailyActivity[key] ?? 0;
              const isSelected = activeDayKey === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelectedDayKey(key)}
                  aria-label={`${formatFullDate(key)}: ${xp} XP earned`}
                  className={`h-9 rounded-lg transition-transform duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E86F38] ${getHeatmapShade(
                    xp
                  )} ${isSelected ? 'ring-2 ring-[#E86F38] ring-offset-2 ring-offset-transparent' : 'hover:scale-[1.04]'}`}
                />
              );
            })}
          </div>

          <div className={`mt-5 flex items-center justify-between text-xs ${tokens.textMuted}`}>
            <span>4 weeks ago</span>
            <div className="flex items-center gap-2">
              <span>Rest</span>
              <span className="inline-block h-3 w-3 rounded-xs bg-zinc-500/40" />
              <span className="inline-block h-3 w-3 rounded-xs bg-zinc-400" />
              <span className="inline-block h-3 w-3 rounded-xs bg-[#E86F38]" />
              <span>100+ XP</span>
            </div>
            <span>Today</span>
          </div>
        </div>

        {/* 7-Day XP Bar Chart */}
        <div className={`rounded-2xl border p-6 sm:p-7 lg:col-span-5 ${tokens.surface} ${tokens.border}`}>
          <h2 className={`text-lg font-semibold ${tokens.textPrimary}`}>
            7-Day Practice Cadence
          </h2>
          <p className={`mt-1 text-xs ${tokens.textMuted}`}>
            Daily XP earned from lessons, quizzes, challenges, and reading
          </p>

          <div className="mt-7 flex h-40 items-end justify-between gap-2.5">
            {recent7Days.map((key, idx) => {
              const xp = progress.dailyActivity[key] ?? 0;
              const heightPct = xp > 0 ? Math.max(14, Math.round((xp / maxDailyXp) * 100)) : 6;
              const isToday = idx === recent7Days.length - 1;
              return (
                <div key={key} className="flex flex-1 flex-col items-center gap-2">
                  <span className={`font-mono text-[11px] tabular-nums ${tokens.textMuted}`}>
                    {xp > 0 ? xp : ''}
                  </span>
                  <div className="flex h-28 w-full items-end">
                    <div
                      className={`w-full rounded-t-md transition-all duration-300 ${
                        isToday
                          ? 'bg-[#E86F38]'
                          : xp > 0
                            ? progress.appearance === 'obsidian'
                              ? 'bg-white/85'
                              : 'bg-zinc-900'
                            : progress.appearance === 'obsidian'
                              ? 'bg-white/10'
                              : 'bg-zinc-200'
                      }`}
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs ${
                      isToday ? `font-semibold ${tokens.textPrimary}` : tokens.textMuted
                    }`}
                  >
                    {formatShortDay(key)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Curriculum Modules & Achievements */}
      <section className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className={`text-xl font-semibold ${pageTitleText}`}>
              Curriculum Modules
            </h2>
            <button
              type="button"
              onClick={() => onNavigateTab('lessons')}
              className={`text-xs font-medium underline-offset-4 hover:underline cursor-pointer ${pageMutedText}`}
            >
              View all lessons
            </button>
          </div>

          <div className={`divide-y rounded-2xl border ${tokens.divide} ${tokens.surface} ${tokens.border}`}>
            {modules.map((mod) => {
              const stats = getModuleCompletion(mod, progress.completedLessonIds);
              const targetLesson =
                mod.lessons.find((l) => !progress.completedLessonIds.includes(l.id)) ??
                mod.lessons[0];

              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => onOpenLesson(targetLesson.id)}
                  className={`flex w-full items-center justify-between gap-5 px-6 py-5 text-left transition-colors cursor-pointer first:rounded-t-2xl last:rounded-b-2xl ${
                    progress.appearance === 'obsidian'
                      ? 'hover:bg-white/[0.03]'
                      : 'hover:bg-zinc-50'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className={`flex flex-wrap items-center gap-2 text-xs ${tokens.textMuted}`}>
                      <span className="font-mono tabular-nums">{mod.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.difficulty}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.estimatedMinutes} min</span>
                    </div>
                    <h3 className={`mt-1 text-base font-semibold ${tokens.textPrimary}`}>
                      {mod.title}
                    </h3>
                    <p className={`mt-1 text-sm line-clamp-1 ${tokens.textMuted}`}>
                      {stripBackticks(mod.subtitle)}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-col items-end gap-1.5">
                    <span className={`font-mono text-xs font-medium tabular-nums ${tokens.textSecondary}`}>
                      {stats.isComplete ? (
                        <span className="inline-flex items-center gap-1 text-emerald-500">
                          <Check className="h-3.5 w-3.5" />
                          Complete
                        </span>
                      ) : (
                        `${stats.completed}/${stats.total} lessons`
                      )}
                    </span>
                    <div
                      className={`h-1.5 w-20 overflow-hidden rounded-full ${
                        progress.appearance === 'obsidian' ? 'bg-white/10' : 'bg-zinc-200'
                      }`}
                    >
                      <div
                        className={`h-full rounded-full ${
                          stats.isComplete ? 'bg-emerald-500' : 'bg-[#E86F38]'
                        }`}
                        style={{ width: `${stats.percent}%` }}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Gamified Achievements & Milestones */}
        <div className="lg:col-span-5">
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className={`text-xl font-semibold ${pageTitleText}`}>
              Milestones
            </h2>
            <span className={`font-mono text-xs tabular-nums ${pageMutedText}`}>
              {achievements.filter((a) => a.unlocked).length} / {achievements.length} unlocked
            </span>
          </div>

          <div className={`divide-y rounded-2xl border ${tokens.divide} ${tokens.surface} ${tokens.border}`}>
            {achievements.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-4 px-5 py-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Award
                      className={`h-4 w-4 shrink-0 ${
                        item.unlocked ? tokens.accentText : tokens.textMuted
                      }`}
                    />
                    <h3
                      className={`text-sm font-semibold ${
                        item.unlocked ? tokens.textPrimary : tokens.textMuted
                      }`}
                    >
                      {item.title}
                    </h3>
                  </div>
                  <p className={`mt-1 text-xs leading-relaxed ${tokens.textMuted}`}>
                    {item.description}
                  </p>
                </div>
                <span
                  className={`shrink-0 font-mono text-xs tabular-nums ${
                    item.unlocked ? 'text-emerald-500 font-medium' : tokens.textMuted
                  }`}
                >
                  {item.unlocked ? 'Unlocked' : item.progressLabel}
                </span>
              </div>
            ))}
          </div>

          {/* Quiet Reset Progress Control */}
          <div className="mt-5 flex items-center justify-end gap-3">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className={`inline-flex items-center gap-1.5 text-xs transition-colors hover:underline cursor-pointer ${pageMutedText}`}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset local progress</span>
              </button>
            ) : (
              <div className="flex items-center gap-2 text-xs">
                <span className={pageMutedText}>Start from 0 XP?</span>
                <button
                  type="button"
                  onClick={() => {
                    onResetProgress();
                    setConfirmReset(false);
                  }}
                  className="rounded-md bg-rose-600 px-2.5 py-1 font-medium text-white hover:bg-rose-700 cursor-pointer"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className={`px-2 py-1 hover:underline cursor-pointer ${pageMutedText}`}
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
