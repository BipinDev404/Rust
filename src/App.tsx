import { useEffect, useState } from 'react';
import type { AppearanceMode, AppTab, UserProgress } from './types/rust';
import { ALL_LESSONS, RUST_MODULES } from './data/lessons';
import { RUST_CHALLENGES } from './data/challenges';
import { RUST_QUIZZES } from './data/quizzes';
import { RUST_ARTICLES } from './data/articles';
import {
  createBlankProgress,
  createInitialProgress,
  formatDateKey,
  recordXpGain,
} from './utils/progressEngine';
import { getThemeTokens } from './utils/themeTokens';
import { TopNav } from './components/TopNav';
import { DashboardView } from './components/DashboardView';
import { LessonsView } from './components/LessonsView';
import { ChallengesView } from './components/ChallengesView';
import { QuizzesView } from './components/QuizzesView';
import { ArticlesView } from './components/ArticlesView';

const STORAGE_KEY = 'rust_learning_progress_v3';

function loadProgress(): UserProgress {
  try {
    window.localStorage.removeItem('rustcraft_progress_v1');
    const legacy = window.localStorage.getItem('rustcraft_progress_v2');
    const raw = window.localStorage.getItem(STORAGE_KEY) ?? legacy;
    if (!raw) return createInitialProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    if (!parsed || typeof parsed.totalXp !== 'number') {
      return createInitialProgress();
    }
    return {
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      completedExerciseIds: Array.isArray(parsed.completedExerciseIds)
        ? parsed.completedExerciseIds
        : [],
      completedQuickQuizIds: Array.isArray(parsed.completedQuickQuizIds)
        ? parsed.completedQuickQuizIds
        : [],
      completedChallengeIds: Array.isArray(parsed.completedChallengeIds)
        ? parsed.completedChallengeIds
        : [],
      readArticleIds: Array.isArray(parsed.readArticleIds) ? parsed.readArticleIds : [],
      quizAttempts: Array.isArray(parsed.quizAttempts) ? parsed.quizAttempts : [],
      dailyActivity:
        parsed.dailyActivity && typeof parsed.dailyActivity === 'object'
          ? parsed.dailyActivity
          : {},
      totalXp: parsed.totalXp,
      appearance:
        parsed.appearance === 'porcelain' ||
        parsed.appearance === 'contrast' ||
        parsed.appearance === 'obsidian'
          ? parsed.appearance
          : 'obsidian',
    };
  } catch {
    return createInitialProgress();
  }
}

export default function App() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [activeLessonId, setActiveLessonId] = useState<string>(() => {
    const saved = loadProgress();
    const next = ALL_LESSONS.find((l) => !saved.completedLessonIds.includes(l.id));
    return next?.id ?? ALL_LESSONS[0].id;
  });
  const [xpNotice, setXpNotice] = useState<string | null>(null);

  const tokens = getThemeTokens(progress.appearance);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors in private browsing
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    if (progress.appearance === 'porcelain') {
      root.classList.remove('dark');
    } else {
      root.classList.add('dark');
    }
  }, [progress.appearance]);

  const showXpBanner = (message: string) => {
    setXpNotice(message);
    window.setTimeout(() => {
      setXpNotice((curr) => (curr === message ? null : curr));
    }, 3200);
  };

  const handleChangeAppearance = (mode: AppearanceMode) => {
    setProgress((prev) => ({ ...prev, appearance: mode }));
  };

  const handleResetProgress = () => {
    setProgress((prev) => createBlankProgress(prev.appearance));
    setActiveLessonId(ALL_LESSONS[0].id);
    showXpBanner('Progress reset to 0 XP');
  };

  const handleContinueLearning = () => {
    const nextLesson =
      ALL_LESSONS.find((l) => !progress.completedLessonIds.includes(l.id)) ?? ALL_LESSONS[0];
    setActiveLessonId(nextLesson.id);
    setActiveTab('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLesson = (lessonId: string) => {
    setActiveLessonId(lessonId);
    setActiveTab('lessons');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCompleteLesson = (lessonId: string, xpReward: number) => {
    setProgress((prev) => {
      if (prev.completedLessonIds.includes(lessonId)) return prev;
      const next = recordXpGain(prev, xpReward);
      showXpBanner(`Lesson complete · +${xpReward} XP`);
      return {
        ...next,
        completedLessonIds: [...next.completedLessonIds, lessonId],
      };
    });
  };

  const handleCompleteExercise = (lessonId: string, xpReward: number) => {
    setProgress((prev) => {
      if (prev.completedExerciseIds.includes(lessonId)) return prev;
      const next = recordXpGain(prev, xpReward);
      showXpBanner(`Exercise verified · +${xpReward} XP`);
      return {
        ...next,
        completedExerciseIds: [...next.completedExerciseIds, lessonId],
      };
    });
  };

  const handleCompleteQuickQuiz = (lessonId: string, xpReward: number) => {
    setProgress((prev) => {
      if (prev.completedQuickQuizIds.includes(lessonId)) return prev;
      const next = recordXpGain(prev, xpReward);
      showXpBanner(`Quick check passed · +${xpReward} XP`);
      return {
        ...next,
        completedQuickQuizIds: [...next.completedQuickQuizIds, lessonId],
      };
    });
  };

  const handleCompleteChallenge = (challengeId: string, xpReward: number) => {
    setProgress((prev) => {
      if (prev.completedChallengeIds.includes(challengeId)) {
        return recordXpGain(prev, 15);
      }
      const next = recordXpGain(prev, xpReward);
      showXpBanner(`Challenge solved · +${xpReward} XP`);
      return {
        ...next,
        completedChallengeIds: [...next.completedChallengeIds, challengeId],
      };
    });
  };

  const handleCompleteQuiz = (
    quizId: string,
    score: number,
    total: number,
    xpReward: number
  ) => {
    setProgress((prev) => {
      const next = recordXpGain(prev, xpReward);
      showXpBanner(`Quiz logged (${score}/${total}) · +${xpReward} XP`);
      return {
        ...next,
        quizAttempts: [
          ...next.quizAttempts,
          {
            quizId,
            score,
            total,
            completedAt: formatDateKey(new Date()),
          },
        ],
      };
    });
  };

  const handleMarkArticleRead = (articleId: string, xpReward: number) => {
    setProgress((prev) => {
      if (prev.readArticleIds.includes(articleId)) return prev;
      const next = recordXpGain(prev, xpReward);
      showXpBanner(`Article completed · +${xpReward} XP`);
      return {
        ...next,
        readArticleIds: [...next.readArticleIds, articleId],
      };
    });
  };

  return (
    <div className={`min-h-screen transition-colors duration-200 ${tokens.pageBg}`}>
      <TopNav
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onContinueLearning={handleContinueLearning}
        appearance={progress.appearance}
        hasStarted={progress.completedLessonIds.length > 0}
      />

      <main className="mx-auto max-w-6xl px-5 pt-8 sm:px-8">
        {activeTab === 'dashboard' && (
          <DashboardView
            progress={progress}
            modules={RUST_MODULES}
            onChangeAppearance={handleChangeAppearance}
            onResetProgress={handleResetProgress}
            onOpenLesson={handleOpenLesson}
            onNavigateTab={setActiveTab}
          />
        )}

        {activeTab === 'lessons' && (
          <LessonsView
            modules={RUST_MODULES}
            activeLessonId={activeLessonId}
            progress={progress}
            appearance={progress.appearance}
            onSelectLesson={(id) => {
              setActiveLessonId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onCompleteLesson={handleCompleteLesson}
            onCompleteExercise={handleCompleteExercise}
            onCompleteQuickQuiz={handleCompleteQuickQuiz}
          />
        )}

        {activeTab === 'challenges' && (
          <ChallengesView
            challenges={RUST_CHALLENGES}
            progress={progress}
            appearance={progress.appearance}
            onCompleteChallenge={handleCompleteChallenge}
          />
        )}

        {activeTab === 'quizzes' && (
          <QuizzesView
            quizzes={RUST_QUIZZES}
            progress={progress}
            appearance={progress.appearance}
            onCompleteQuiz={handleCompleteQuiz}
          />
        )}

        {activeTab === 'articles' && (
          <ArticlesView
            articles={RUST_ARTICLES}
            progress={progress}
            appearance={progress.appearance}
            onMarkArticleRead={handleMarkArticleRead}
          />
        )}
      </main>

      {/* Subtle XP Toast Notification */}
      {xpNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 rounded-xl border border-white/15 bg-zinc-950 px-4 py-3 text-xs font-semibold text-white shadow-lg"
        >
          {xpNotice}
        </div>
      )}

      {/* Quiet Editorial Footer */}
      <footer
        className={`border-t py-8 ${
          progress.appearance === 'porcelain'
            ? 'border-zinc-200 text-zinc-500'
            : 'border-white/10 text-zinc-500'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 text-xs sm:px-8">
          <span>Rust · Interactive Learning Studio</span>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => setActiveTab('lessons')}
              className="hover:underline cursor-pointer"
            >
              Lessons
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('challenges')}
              className="hover:underline cursor-pointer"
            >
              Challenges
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('quizzes')}
              className="hover:underline cursor-pointer"
            >
              Quizzes
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('articles')}
              className="hover:underline cursor-pointer"
            >
              Articles
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
