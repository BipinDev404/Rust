import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import type { AppearanceMode, ContentLevel, RustQuiz, UserProgress } from '../types/rust';
import { getThemeTokens } from '../utils/themeTokens';
import { CodeBlock } from './CodeBlock';
import { InlineCodeText } from './InlineCodeText';

interface QuizzesViewProps {
  quizzes: RustQuiz[];
  progress: UserProgress;
  appearance: AppearanceMode;
  onCompleteQuiz: (quizId: string, score: number, total: number, xpReward: number) => void;
}

const QUIZ_LEVELS: ReadonlyArray<'All' | ContentLevel> = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
];

export function QuizzesView({
  quizzes,
  progress,
  appearance,
  onCompleteQuiz,
}: QuizzesViewProps) {
  const [levelFilter, setLevelFilter] = useState<'All' | ContentLevel>('All');
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [finished, setFinished] = useState(false);

  const tokens = getThemeTokens(appearance);
  const isDarkPage = appearance !== 'porcelain';
  const isLightSurface = appearance !== 'obsidian';

  const dailySprintQuiz: RustQuiz = useMemo(() => {
    const picked = quizzes
      .filter((_, idx) => idx % 2 === 0)
      .slice(0, 8)
      .map((q) => q.questions[0]);
    return {
      id: 'quiz-daily-sprint',
      moduleId: 'all',
      title: 'Quick Daily Mix Sprint',
      level: 'Intermediate',
      description:
        'Eight handpicked Rust questions spanning basics, ownership, lifetimes, traits, concurrency, and systems performance.',
      xpReward: 180,
      questions: picked,
    };
  }, [quizzes]);

  const allQuizzes = useMemo(() => [dailySprintQuiz, ...quizzes], [dailySprintQuiz, quizzes]);
  const activeQuiz = allQuizzes.find((q) => q.id === activeQuizId) ?? null;

  const filteredQuizzes = useMemo(
    () =>
      levelFilter === 'All'
        ? quizzes
        : quizzes.filter((q) => q.level === levelFilter),
    [quizzes, levelFilter]
  );

  const totalQuestionsCount = useMemo(
    () => quizzes.reduce((acc, q) => acc + q.questions.length, 0),
    [quizzes]
  );

  const startQuiz = (quizId: string) => {
    setActiveQuizId(quizId);
    setQuestionIdx(0);
    setSelectedOption(null);
    setAnswers([]);
    setFinished(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getBestScore = (quizId: string) => {
    const matches = progress.quizAttempts.filter((a) => a.quizId === quizId);
    if (matches.length === 0) return null;
    return matches.reduce((best, curr) =>
      curr.score / curr.total > best.score / best.total ? curr : best
    );
  };

  // Active Quiz Session Runner
  if (activeQuiz) {
    const currentQuestion = activeQuiz.questions[questionIdx];
    const totalQuestions = activeQuiz.questions.length;

    const handleNext = () => {
      if (selectedOption === null) return;
      const updatedAnswers = [...answers, selectedOption];
      setAnswers(updatedAnswers);

      if (questionIdx + 1 < totalQuestions) {
        setQuestionIdx((idx) => idx + 1);
        setSelectedOption(null);
      } else {
        const finalScore = updatedAnswers.reduce(
          (acc, ans, idx) => acc + (ans === activeQuiz.questions[idx].correctIndex ? 1 : 0),
          0
        );
        const earnedXp = Math.max(
          25,
          Math.round((finalScore / totalQuestions) * activeQuiz.xpReward)
        );
        onCompleteQuiz(activeQuiz.id, finalScore, totalQuestions, earnedXp);
        setFinished(true);
      }
    };

    if (finished) {
      const score = answers.reduce(
        (acc, ans, idx) => acc + (ans === activeQuiz.questions[idx].correctIndex ? 1 : 0),
        0
      );
      const pct = Math.round((score / totalQuestions) * 100);
      const earnedXp = Math.max(25, Math.round((score / totalQuestions) * activeQuiz.xpReward));

      return (
        <div className="mx-auto max-w-2xl pb-16">
          <section className={`rounded-2xl border p-8 sm:p-10 ${tokens.surface} ${tokens.border}`}>
            <p className={`text-xs font-medium ${tokens.accentText}`}>
              Quiz Complete · +{earnedXp} XP logged
            </p>
            <h1 className={`mt-2 text-3xl font-semibold tracking-tight ${tokens.textPrimary}`}>
              {activeQuiz.title}
            </h1>

            <div className={`mt-8 grid grid-cols-3 divide-x rounded-xl border ${tokens.divide} ${tokens.surfaceMuted} ${tokens.border}`}>
              <div className="p-4 text-center">
                <p className={`text-xs ${tokens.textMuted}`}>Score</p>
                <p className={`mt-1 font-mono text-2xl font-semibold tabular-nums ${tokens.textPrimary}`}>
                  {score}/{totalQuestions}
                </p>
              </div>
              <div className="p-4 text-center">
                <p className={`text-xs ${tokens.textMuted}`}>Accuracy</p>
                <p className={`mt-1 font-mono text-2xl font-semibold tabular-nums ${tokens.textPrimary}`}>
                  {pct}%
                </p>
              </div>
              <div className="p-4 text-center">
                <p className={`text-xs ${tokens.textMuted}`}>XP Earned</p>
                <p className={`mt-1 font-mono text-2xl font-semibold tabular-nums ${tokens.accentText}`}>
                  +{earnedXp}
                </p>
              </div>
            </div>

            <p className={`mt-6 text-sm leading-relaxed ${tokens.textSecondary}`}>
              {pct === 100
                ? 'Flawless run. Every Rust concept in this module is locked in.'
                : pct >= 75
                  ? 'Strong accuracy. Review any missed explanations and tackle a coding challenge next.'
                  : 'Solid start. Revisit the corresponding lesson notes and retake the quiz to sharpen your recall.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => startQuiz(activeQuiz.id)}
                className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${tokens.primaryBtn}`}
              >
                <RotateCcw className="h-4 w-4" />
                <span>Retake Quiz</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveQuizId(null)}
                className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${tokens.secondaryBtn}`}
              >
                <ArrowLeft className="h-4 w-4" />
                <span>All Quizzes</span>
              </button>
            </div>
          </section>
        </div>
      );
    }

    const isAnswered = selectedOption !== null;
    const isCorrect = selectedOption === currentQuestion.correctIndex;

    return (
      <div className="mx-auto max-w-3xl pb-16">
        <button
          type="button"
          onClick={() => setActiveQuizId(null)}
          className={`mb-5 inline-flex items-center gap-1.5 text-xs font-medium hover:underline cursor-pointer ${
            isDarkPage ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-950'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to all quizzes</span>
        </button>

        <section className={`rounded-2xl border p-6 sm:p-10 ${tokens.surface} ${tokens.border}`}>
          <div className="flex items-center justify-between gap-4">
            <span className={`text-xs font-medium ${tokens.accentText}`}>
              {activeQuiz.title}
            </span>
            <span className={`font-mono text-xs tabular-nums ${tokens.textMuted}`}>
              Question {questionIdx + 1} of {totalQuestions}
            </span>
          </div>

          <div
            className={`mt-3 h-1.5 w-full overflow-hidden rounded-full ${
              appearance === 'obsidian' ? 'bg-white/10' : 'bg-zinc-200'
            }`}
          >
            <div
              className="h-full rounded-full bg-[#E86F38] transition-all duration-200"
              style={{ width: `${((questionIdx + 1) / totalQuestions) * 100}%` }}
            />
          </div>

          <h2 className={`mt-6 text-xl font-semibold leading-snug ${tokens.textPrimary}`}>
            <InlineCodeText text={currentQuestion.prompt} />
          </h2>

          {currentQuestion.code && <CodeBlock code={currentQuestion.code} caption="Inspect Code" />}

          <div className="mt-6 space-y-3" role="radiogroup" aria-label="Quiz answer choices">
            {currentQuestion.options.map((opt, idx) => {
              const chosen = selectedOption === idx;
              const correctChoice = idx === currentQuestion.correctIndex;
              let stateStyle = `${tokens.surfaceMuted} ${tokens.border}`;

              if (isAnswered) {
                if (correctChoice) {
                  stateStyle = 'border-emerald-500/60 bg-emerald-500/10';
                } else if (chosen) {
                  stateStyle = 'border-rose-500/60 bg-rose-500/10';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => setSelectedOption(idx)}
                  className={`flex w-full items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left text-sm transition-colors cursor-pointer disabled:cursor-default ${stateStyle} ${
                    !isAnswered
                      ? appearance === 'obsidian'
                        ? 'hover:border-white/30'
                        : 'hover:border-zinc-400'
                      : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span className={`font-mono text-xs font-semibold ${tokens.textMuted}`}>
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span className={tokens.textPrimary}>
                      <InlineCodeText text={opt} />
                    </span>
                  </div>

                  {isAnswered && correctChoice && (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                  )}
                  {isAnswered && chosen && !correctChoice && (
                    <XCircle className="h-4 w-4 shrink-0 text-rose-500" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-6 rounded-xl border p-4 ${tokens.surfaceMuted} ${tokens.border}`}
            >
              <p
                className={`text-xs font-semibold ${
                  isCorrect
                    ? isLightSurface
                      ? 'text-emerald-700'
                      : 'text-emerald-400'
                    : isLightSurface
                      ? 'text-rose-700'
                      : 'text-rose-400'
                }`}
              >
                {isCorrect ? 'Correct Answer' : 'Not quite — here is why'}
              </p>
              <p className={`mt-1.5 text-sm leading-relaxed ${tokens.textSecondary}`}>
                <InlineCodeText text={currentQuestion.explanation} />
              </p>
            </div>
          )}

          <div className="mt-7 flex justify-end">
            <button
              type="button"
              disabled={!isAnswered}
              onClick={handleNext}
              className={`inline-flex h-11 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 ${tokens.primaryBtn}`}
            >
              <span>{questionIdx + 1 < totalQuestions ? 'Next Question' : 'Finish Quiz'}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </div>
    );
  }

  // Quiz Selection Hub
  return (
    <div className="space-y-8 pb-16">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={`font-mono text-xs tabular-nums ${tokens.accentText}`}>
            {quizzes.length} Topic Quizzes · {totalQuestionsCount} Questions
          </p>
          <h1
            className={`mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl ${
              isDarkPage ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Interactive Quizzes
          </h1>
          <p className={`mt-1.5 max-w-2xl text-sm ${isDarkPage ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Test your understanding of Rust’s compiler, borrow checker, lifetimes, concurrency, and systems idioms.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter quizzes by level"
          className={`inline-flex items-center gap-1 rounded-xl p-1 ${tokens.segmentTrack}`}
        >
          {QUIZ_LEVELS.map((lvl) => {
            const active = levelFilter === lvl;
            return (
              <button
                key={lvl}
                type="button"
                aria-pressed={active}
                onClick={() => setLevelFilter(lvl)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? tokens.segmentActive : tokens.segmentInactive
                }`}
              >
                {lvl === 'All' ? 'All Levels' : lvl}
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Daily Mixed Sprint */}
      <section
        className={`flex flex-wrap items-center justify-between gap-6 rounded-2xl border p-7 sm:p-8 ${tokens.spotlightSurface} ${tokens.spotlightBorder}`}
      >
        <div className="max-w-xl">
          <p className="text-xs font-medium text-[#F08250]">
            Featured Assessment · {dailySprintQuiz.questions.length} questions · +
            {dailySprintQuiz.xpReward} XP
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            {dailySprintQuiz.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            {dailySprintQuiz.description}
          </p>
        </div>
        <button
          type="button"
          onClick={() => startQuiz(dailySprintQuiz.id)}
          className="inline-flex h-11 items-center gap-2 rounded-xl bg-white px-5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>Start Daily Mix</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>

      {/* Topic Quiz Grid */}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {filteredQuizzes.map((quiz, idx) => {
          const best = getBestScore(quiz.id);
          return (
            <div
              key={quiz.id}
              className={`flex flex-col justify-between rounded-2xl border p-6 ${tokens.surface} ${tokens.border}`}
            >
              <div>
                <div className={`flex items-center justify-between text-xs ${tokens.textMuted}`}>
                  <span className="font-mono tabular-nums">
                    {String(idx + 1).padStart(2, '0')} · {quiz.level}
                  </span>
                  <span className="font-mono tabular-nums">
                    {quiz.questions.length} Qs · +{quiz.xpReward} XP
                  </span>
                </div>
                <h3 className={`mt-2.5 text-lg font-semibold ${tokens.textPrimary}`}>
                  {quiz.title}
                </h3>
                <p className={`mt-2 text-sm leading-relaxed ${tokens.textSecondary}`}>
                  <InlineCodeText text={quiz.description} />
                </p>
              </div>

              <div className={`mt-6 flex items-center justify-between border-t pt-4 ${tokens.border}`}>
                <span className={`font-mono text-xs tabular-nums ${tokens.textMuted}`}>
                  {best
                    ? `Best: ${best.score}/${best.total} (${Math.round(
                        (best.score / best.total) * 100
                      )}%)`
                    : 'Not attempted'}
                </span>
                <button
                  type="button"
                  onClick={() => startQuiz(quiz.id)}
                  className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${tokens.primaryBtn}`}
                >
                  <span>{best ? 'Retake' : 'Start Quiz'}</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
