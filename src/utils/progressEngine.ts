import type { Achievement, QuizAttempt, RankInfo, RustModule, UserProgress } from '../types/rust';

export const RANKS: Array<{ level: number; title: string; minXp: number }> = [
  { level: 1, title: 'Novice Ferrisian', minXp: 0 },
  { level: 2, title: 'Syntax Craftsman', minXp: 250 },
  { level: 3, title: 'Borrow Apprentice', minXp: 600 },
  { level: 4, title: 'Trait Architect', minXp: 1100 },
  { level: 5, title: 'Lifetime Engineer', minXp: 1750 },
  { level: 6, title: 'Systems Master', minXp: 2600 },
];

export function formatDateKey(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getRecentDateKeys(days: number, referenceDate: Date = new Date()): string[] {
  const keys: string[] = [];
  for (let offset = days - 1; offset >= 0; offset -= 1) {
    const d = new Date(referenceDate);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - offset);
    keys.push(formatDateKey(d));
  }
  return keys;
}

export function calculateStreak(
  dailyActivity: Record<string, number>,
  referenceDate: Date = new Date()
): number {
  const todayKey = formatDateKey(referenceDate);
  const yesterday = new Date(referenceDate);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayKey = formatDateKey(yesterday);

  // Streak is alive if active today or yesterday
  let cursor = new Date(referenceDate);
  cursor.setHours(0, 0, 0, 0);

  if ((dailyActivity[todayKey] ?? 0) > 0) {
    // start from today
  } else if ((dailyActivity[yesterdayKey] ?? 0) > 0) {
    cursor.setDate(cursor.getDate() - 1);
  } else {
    return 0;
  }

  let streak = 0;
  while ((dailyActivity[formatDateKey(cursor)] ?? 0) > 0) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export function calculateLongestStreak(dailyActivity: Record<string, number>): number {
  const activeDates = Object.entries(dailyActivity)
    .filter(([, xp]) => xp > 0)
    .map(([key]) => key)
    .sort();

  if (activeDates.length === 0) return 0;

  let longest = 1;
  let current = 1;

  for (let i = 1; i < activeDates.length; i += 1) {
    const prev = new Date(`${activeDates[i - 1]}T00:00:00`);
    const next = new Date(`${activeDates[i]}T00:00:00`);
    const diffDays = Math.round((next.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      current += 1;
      if (current > longest) longest = current;
    } else if (diffDays > 1) {
      current = 1;
    }
  }

  return longest;
}

export function getRankInfo(totalXp: number): RankInfo {
  const safeXp = Math.max(0, totalXp);
  let active = RANKS[0];
  let next = RANKS[1];

  for (let i = 0; i < RANKS.length; i += 1) {
    if (safeXp >= RANKS[i].minXp) {
      active = RANKS[i];
      next = RANKS[i + 1] ?? {
        level: RANKS[i].level + 1,
        title: RANKS[i].title,
        minXp: RANKS[i].minXp + 1000,
      };
    }
  }

  const span = Math.max(1, next.minXp - active.minXp);
  const earnedInTier = Math.min(span, safeXp - active.minXp);
  const progressPercent = Math.round((earnedInTier / span) * 100);

  return {
    level: active.level,
    title: active.title,
    minXp: active.minXp,
    nextXp: next.minXp,
    progressPercent,
  };
}

export function calculateQuizAccuracy(attempts: QuizAttempt[]): number {
  if (attempts.length === 0) return 0;
  let earned = 0;
  let possible = 0;
  for (const attempt of attempts) {
    earned += attempt.score;
    possible += attempt.total;
  }
  if (possible === 0) return 0;
  return Math.round((earned / possible) * 100);
}

export function getModuleCompletion(
  module: RustModule,
  completedLessonIds: string[]
): { completed: number; total: number; percent: number; isComplete: boolean } {
  const total = module.lessons.length;
  const completed = module.lessons.filter((l) => completedLessonIds.includes(l.id)).length;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  return {
    completed,
    total,
    percent,
    isComplete: total > 0 && completed === total,
  };
}

export function recordXpGain(
  progress: UserProgress,
  xpDelta: number,
  referenceDate: Date = new Date()
): UserProgress {
  if (xpDelta <= 0) return progress;
  const key = formatDateKey(referenceDate);
  return {
    ...progress,
    totalXp: progress.totalXp + xpDelta,
    dailyActivity: {
      ...progress.dailyActivity,
      [key]: (progress.dailyActivity[key] ?? 0) + xpDelta,
    },
  };
}

export function computeAchievements(
  progress: UserProgress,
  modules: RustModule[],
  referenceDate: Date = new Date()
): Achievement[] {
  const streak = calculateStreak(progress.dailyActivity, referenceDate);
  const completedModules = modules.filter((m) =>
    getModuleCompletion(m, progress.completedLessonIds).isComplete
  ).length;
  const hasPerfectQuiz = progress.quizAttempts.some((a) => a.total > 0 && a.score === a.total);

  return [
    {
      id: 'first-compile',
      title: 'First Compilation',
      description: 'Complete your first Rust lesson and verify an exercise.',
      unlocked: progress.completedLessonIds.length >= 1,
      progressLabel: `${Math.min(progress.completedLessonIds.length, 1)} / 1 lesson`,
    },
    {
      id: 'streak-keeper',
      title: 'Steady Momentum',
      description: 'Maintain a 3-day active Rust learning streak.',
      unlocked: streak >= 3,
      progressLabel: `${Math.min(streak, 3)} / 3 days`,
    },
    {
      id: 'challenge-solver',
      title: 'Compiler Whisperer',
      description: 'Pass 3 interactive Rust coding challenges.',
      unlocked: progress.completedChallengeIds.length >= 3,
      progressLabel: `${Math.min(progress.completedChallengeIds.length, 3)} / 3 challenges`,
    },
    {
      id: 'perfect-quiz',
      title: 'Zero Warnings',
      description: 'Score 100% accuracy on any concept quiz.',
      unlocked: hasPerfectQuiz,
      progressLabel: hasPerfectQuiz ? 'Achieved' : '0 / 1 perfect quiz',
    },
    {
      id: 'deep-reader',
      title: 'Systems Scholar',
      description: 'Read 2 deep-dive Rust engineering articles.',
      unlocked: progress.readArticleIds.length >= 2,
      progressLabel: `${Math.min(progress.readArticleIds.length, 2)} / 2 articles`,
    },
    {
      id: 'module-master',
      title: 'Module Mastery',
      description: 'Complete at least 2 full Rust curriculum modules.',
      unlocked: completedModules >= 2,
      progressLabel: `${Math.min(completedModules, 2)} / 2 modules`,
    },
  ];
}

export function createInitialProgress(appearance: UserProgress['appearance'] = 'obsidian'): UserProgress {
  return createBlankProgress(appearance);
}

export function createBlankProgress(appearance: UserProgress['appearance'] = 'obsidian'): UserProgress {
  return {
    completedLessonIds: [],
    completedExerciseIds: [],
    completedQuickQuizIds: [],
    completedChallengeIds: [],
    readArticleIds: [],
    quizAttempts: [],
    dailyActivity: {},
    totalXp: 0,
    appearance,
  };
}
