import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateLongestStreak,
  calculateQuizAccuracy,
  calculateStreak,
  computeAchievements,
  createBlankProgress,
  createInitialProgress,
  getModuleCompletion,
  getRankInfo,
  recordXpGain,
} from './progressEngine';
import { RUST_MODULES } from '../data/lessons';

test('rank progression advances accurately across XP tiers', () => {
  const r1 = getRankInfo(0);
  assert.equal(r1.level, 1);
  assert.equal(r1.title, 'Novice Ferrisian');
  assert.equal(r1.progressPercent, 0);

  const r2 = getRankInfo(320);
  assert.equal(r2.level, 2);
  assert.equal(r2.title, 'Syntax Craftsman');
  assert.ok(r2.progressPercent > 0 && r2.progressPercent < 100);

  const r6 = getRankInfo(3000);
  assert.equal(r6.level, 6);
  assert.equal(r6.title, 'Systems Master');
});

test('streak and longest streak count consecutive active days accurately', () => {
  const ref = new Date('2026-12-05T12:00:00');
  const activity = {
    '2026-11-28': 50,
    '2026-11-29': 80,
    '2026-11-30': 60,
    '2026-12-01': 40,
    '2026-12-03': 70,
    '2026-12-04': 100,
    '2026-12-05': 55,
  };

  assert.equal(calculateStreak(activity, ref), 3);
  assert.equal(calculateLongestStreak(activity), 4);
});

test('quiz accuracy and module completion compute percentages accurately', () => {
  assert.equal(calculateQuizAccuracy([]), 0);
  assert.equal(
    calculateQuizAccuracy([
      { quizId: 'q1', score: 3, total: 4, completedAt: '2026-12-04' },
      { quizId: 'q2', score: 4, total: 4, completedAt: '2026-12-05' },
    ]),
    88
  );

  const mod0 = RUST_MODULES[0];
  const partial = getModuleCompletion(mod0, [mod0.lessons[0].id]);
  assert.equal(partial.percent, 20);
  assert.equal(partial.isComplete, false);

  const full = getModuleCompletion(
    mod0,
    mod0.lessons.map((l) => l.id)
  );
  assert.equal(full.percent, 100);
  assert.equal(full.isComplete, true);
});

test('recordXpGain increments total XP and logs daily activity for streak tracking', () => {
  const ref = new Date('2026-12-05T10:00:00');
  const blank = createBlankProgress('obsidian');
  const updated = recordXpGain(blank, 120, ref);

  assert.equal(updated.totalXp, 120);
  assert.equal(updated.dailyActivity['2026-12-05'], 120);
  assert.equal(calculateStreak(updated.dailyActivity, ref), 1);
});

test('createInitialProgress starts completely fresh with zero demo data and achievements unlock on progress', () => {
  const ref = new Date('2026-12-05T10:00:00');
  const initial = createInitialProgress('obsidian');
  assert.equal(initial.totalXp, 0);
  assert.equal(initial.completedLessonIds.length, 0);
  assert.equal(initial.completedQuickQuizIds.length, 0);
  assert.equal(initial.completedChallengeIds.length, 0);
  assert.equal(initial.quizAttempts.length, 0);
  assert.equal(calculateStreak(initial.dailyActivity, ref), 0);

  const initialAchievements = computeAchievements(initial, RUST_MODULES, ref);
  assert.equal(initialAchievements.every((a) => !a.unlocked), true);

  const afterLesson = {
    ...recordXpGain(initial, 100, ref),
    completedLessonIds: [RUST_MODULES[0].lessons[0].id],
  };
  const nextAchievements = computeAchievements(afterLesson, RUST_MODULES, ref);
  assert.equal(
    nextAchievements.find((a) => a.id === 'first-compile')?.unlocked,
    true
  );
});
