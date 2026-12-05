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
import { MobileBottomNav } from './components/MobileBottomNav';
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

      <main className="mx-auto max-w-6xl px-4 pt-5 sm:px-8 md:pt-8">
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
          className="fixed bottom-20 inset-x-4 z-50 rounded-xl border border-white/15 bg-zinc-950 px-4 py-3 text-center text-xs font-semibold text-white shadow-lg sm:inset-x-auto sm:right-6 sm:text-left md:bottom-6"
        >
          {xpNotice}
        </div>
      )}

      {/* Quiet Editorial Footer with Developer Attribution */}
      <footer
        className={`border-t pt-8 pb-24 md:pb-8 ${
          progress.appearance === 'porcelain'
            ? 'border-zinc-200 text-zinc-600'
            : 'border-white/10 text-zinc-400'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 text-xs sm:px-8 md:flex-row">
          <div className="flex flex-col items-center gap-1.5 text-center md:items-start md:text-left">
            <span
              className={`font-medium ${
                progress.appearance === 'porcelain' ? 'text-zinc-900' : 'text-zinc-200'
              }`}
            >
              Rust · Interactive Learning Studio
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 md:justify-start">
              <span>Developed by</span>
              <span
                className={`font-semibold ${
                  progress.appearance === 'porcelain' ? 'text-zinc-950' : 'text-white'
                }`}
              >
                Bipin Yadav
              </span>
              <span aria-hidden="true">·</span>
              <a
                href="https://github.com/bipindev404"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 font-mono font-medium transition-colors hover:underline ${
                  progress.appearance === 'porcelain'
                    ? 'text-zinc-900 hover:text-[#C85322]'
                    : 'text-zinc-200 hover:text-[#F08250]'
                }`}
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-3.5 w-3.5 shrink-0"
                >
                  <path d="M12 0.5C5.648 0.5 0.5 5.648 0.5 12c0 5.084 3.292 9.395 7.86 10.918.575.106.785-.25.785-.555 0-.273-.01-1-.015-1.963-3.197.694-3.872-1.54-3.872-1.54-.523-1.328-1.277-1.682-1.277-1.682-1.044-.714.079-.7.079-.7 1.155.081 1.763 1.186 1.763 1.186 1.026 1.758 2.692 1.25 3.348.956.104-.743.402-1.25.73-1.538-2.552-.29-5.235-1.276-5.235-5.678 0-1.254.448-2.28 1.183-3.083-.119-.29-.513-1.458.112-3.04 0 0 .965-.309 3.162 1.178a11.02 11.02 0 0 1 2.88-.387c.977.005 1.962.132 2.88.387 2.195-1.487 3.158-1.178 3.158-1.178.627 1.582.233 2.75.114 3.04.737.803 1.182 1.829 1.182 3.083 0 4.413-2.687 5.385-5.247 5.669.413.355.781 1.057.781 2.131 0 1.539-.014 2.78-.014 3.158 0 .308.208.667.791.554C20.212 21.391 23.5 17.082 23.5 12 23.5 5.648 18.352.5 12 .5Z" />
                </svg>
                <span>github.com/bipindev404</span>
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => {
                setActiveTab('lessons');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:underline cursor-pointer"
            >
              Lessons
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('challenges');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:underline cursor-pointer"
            >
              Challenges
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('quizzes');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:underline cursor-pointer"
            >
              Quizzes
            </button>
            <button
              type="button"
              onClick={() => {
                setActiveTab('articles');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:underline cursor-pointer"
            >
              Articles
            </button>
          </div>
        </div>
      </footer>

      {/* Native Mobile Bottom Tab Bar */}
      <MobileBottomNav
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        appearance={progress.appearance}
      />
    </div>
  );
}
