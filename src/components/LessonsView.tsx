import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Eye,
  Info,
  Play,
  RotateCcw,
} from 'lucide-react';
import type { AppearanceMode, CodeEvaluationResult, RustModule, UserProgress } from '../types/rust';
import { evaluateRustCode } from '../utils/rustEngine';
import { getThemeTokens } from '../utils/themeTokens';
import { CodeBlock } from './CodeBlock';
import { OwnershipVisualizer } from './OwnershipVisualizer';
import { InlineCodeText, stripBackticks } from './InlineCodeText';

interface LessonsViewProps {
  modules: RustModule[];
  activeLessonId: string;
  progress: UserProgress;
  appearance: AppearanceMode;
  onSelectLesson: (lessonId: string) => void;
  onCompleteLesson: (lessonId: string, xpReward: number) => void;
  onCompleteExercise: (lessonId: string, xpReward: number) => void;
  onCompleteQuickQuiz: (lessonId: string, xpReward: number) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];
const QUICK_QUIZ_XP = 20;

export function LessonsView({
  modules,
  activeLessonId,
  progress,
  appearance,
  onSelectLesson,
  onCompleteLesson,
  onCompleteExercise,
  onCompleteQuickQuiz,
}: LessonsViewProps) {
  const tokens = getThemeTokens(appearance);
  const isLightSurface = appearance !== 'obsidian';
  const allLessons = modules.flatMap((m) => m.lessons);
  const currentIndex = Math.max(
    0,
    allLessons.findIndex((l) => l.id === activeLessonId)
  );
  const lesson = allLessons[currentIndex] ?? allLessons[0];
  const currentModule = modules.find((m) => m.id === lesson.moduleId) ?? modules[0];
  const nextLesson = allLessons[currentIndex + 1];

  const [mobileCurriculumOpen, setMobileCurriculumOpen] = useState(false);
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => ({
    [currentModule.id]: true,
  }));
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [code, setCode] = useState(lesson.exercise.starterCode);
  const [evalResult, setEvalResult] = useState<CodeEvaluationResult | null>(null);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setCode(lesson.exercise.starterCode);
    setEvalResult(null);
    setShowSolution(false);
    setSelectedQuizOption(null);
  }, [lesson.id, lesson.exercise.starterCode]);

  useEffect(() => {
    setExpandedModules((prev) =>
      prev[lesson.moduleId] ? prev : { ...prev, [lesson.moduleId]: true }
    );
  }, [lesson.moduleId]);

  const isLessonDone = progress.completedLessonIds.includes(lesson.id);
  const isExerciseDone = progress.completedExerciseIds.includes(lesson.id);
  const isQuickQuizDone = progress.completedQuickQuizIds.includes(lesson.id);

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) => ({ ...prev, [moduleId]: !prev[moduleId] }));
  };

  const handleSelectQuizOption = (optionIndex: number) => {
    setSelectedQuizOption(optionIndex);
    if (optionIndex === lesson.quickQuiz.correctIndex) {
      onCompleteQuickQuiz(lesson.id, QUICK_QUIZ_XP);
    }
  };

  const handleRunExercise = () => {
    const result = evaluateRustCode(
      code,
      lesson.exercise.rules,
      lesson.exercise.expectedOutput
    );
    setEvalResult(result);
    if (result.passed) {
      onCompleteExercise(lesson.id, lesson.exercise.xpReward);
      onCompleteLesson(lesson.id, lesson.xpReward);
    }
  };

  const isQuizCorrect =
    selectedQuizOption !== null && selectedQuizOption === lesson.quickQuiz.correctIndex;
  const isQuizWrong =
    selectedQuizOption !== null && selectedQuizOption !== lesson.quickQuiz.correctIndex;

  return (
    <div className="grid gap-5 pb-12 lg:grid-cols-12 lg:gap-8 lg:pb-16">
      {/* Mobile Collapsible Curriculum Toggle */}
      <div className="lg:hidden">
        <button
          type="button"
          onClick={() => setMobileCurriculumOpen((prev) => !prev)}
          aria-expanded={mobileCurriculumOpen}
          className={`flex min-h-[48px] w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors cursor-pointer ${tokens.surface} ${tokens.border}`}
        >
          <div className="min-w-0">
            <p className={`text-[11px] font-medium ${tokens.accentText}`}>
              Curriculum · Module {currentModule.number}
            </p>
            <p className={`truncate text-sm font-semibold ${tokens.textPrimary}`}>
              {stripBackticks(lesson.title)}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span className={`font-mono text-xs tabular-nums ${tokens.textMuted}`}>
              {progress.completedLessonIds.length}/{allLessons.length}
            </span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-150 ${tokens.textMuted} ${
                mobileCurriculumOpen ? 'rotate-180' : ''
              }`}
            />
          </div>
        </button>
      </div>

      {/* Collapsible Accordion Curriculum Sidebar */}
      <aside
        aria-label="Lesson curriculum"
        className={`custom-scrollbar rounded-2xl border p-4 sm:p-5 lg:col-span-4 lg:block lg:self-start lg:sticky lg:top-24 lg:max-h-[calc(100vh-7.5rem)] lg:overflow-y-auto ${
          mobileCurriculumOpen ? 'block max-h-[60vh] overflow-y-auto' : 'hidden'
        } ${tokens.surface} ${tokens.border}`}
      >
        <div className={`flex items-baseline justify-between border-b pb-3.5 ${tokens.border}`}>
          <h2 className={`text-sm font-semibold ${tokens.textPrimary}`}>
            Rust Curriculum
          </h2>
          <span className={`font-mono text-xs tabular-nums ${tokens.textMuted}`}>
            {progress.completedLessonIds.length}/{allLessons.length} done
          </span>
        </div>

        <div className={`mt-2 divide-y ${tokens.divide}`}>
          {modules.map((mod) => {
            const isExpanded = Boolean(expandedModules[mod.id]);
            const modCompletedCount = mod.lessons.filter((item) =>
              progress.completedLessonIds.includes(item.id)
            ).length;
            const containsActive = mod.id === currentModule.id;

            return (
              <div key={mod.id} className="py-2.5 first:pt-2 last:pb-0">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleModule(mod.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2 py-1.5 text-left transition-colors cursor-pointer ${
                    appearance === 'obsidian'
                      ? 'hover:bg-white/[0.04]'
                      : 'hover:bg-zinc-100/80'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-2">
                    {isExpanded ? (
                      <ChevronDown className={`h-3.5 w-3.5 shrink-0 ${tokens.textMuted}`} />
                    ) : (
                      <ChevronRight className={`h-3.5 w-3.5 shrink-0 ${tokens.textMuted}`} />
                    )}
                    <span
                      className={`truncate text-xs font-semibold ${
                        containsActive ? tokens.textPrimary : tokens.textSecondary
                      }`}
                    >
                      {mod.number}. {mod.title}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-[11px] tabular-nums ${
                      modCompletedCount === mod.lessons.length
                        ? isLightSurface
                          ? 'text-emerald-700 font-medium'
                          : 'text-emerald-400 font-medium'
                        : tokens.textMuted
                    }`}
                  >
                    {modCompletedCount}/{mod.lessons.length}
                  </span>
                </button>

                {isExpanded && (
                  <div className="mt-1.5 space-y-1 pl-2">
                    {mod.lessons.map((item) => {
                      const selected = item.id === lesson.id;
                      const done = progress.completedLessonIds.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onSelectLesson(item.id);
                            setMobileCurriculumOpen(false);
                          }}
                          aria-current={selected ? 'true' : undefined}
                          className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[13px] transition-colors cursor-pointer ${
                            selected
                              ? appearance === 'obsidian'
                                ? 'bg-white text-zinc-950 font-medium'
                                : 'bg-zinc-950 text-white font-medium'
                              : appearance === 'obsidian'
                                ? 'text-zinc-300 hover:bg-white/5 hover:text-white'
                                : 'text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950'
                          }`}
                        >
                          <span className="truncate">{stripBackticks(item.title)}</span>
                          {done && (
                            <Check
                              aria-label="Completed"
                              className="h-3.5 w-3.5 shrink-0 text-emerald-500"
                            />
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Main Editorial Lesson Workspace */}
      <article className={`min-w-0 rounded-2xl border p-5 sm:p-10 lg:col-span-8 ${tokens.surface} ${tokens.border}`}>
        <div className={`flex flex-wrap items-center gap-2 text-xs ${tokens.textMuted}`}>
          <span className={`font-medium ${tokens.accentText}`}>
            Module {currentModule.number}
          </span>
          <span aria-hidden="true">·</span>
          <span>{currentModule.difficulty}</span>
          <span aria-hidden="true">·</span>
          <span>{lesson.durationMin} min</span>
          <span aria-hidden="true">·</span>
          <span className="font-mono tabular-nums">+{lesson.xpReward} XP</span>
          {isLessonDone && (
            <>
              <span aria-hidden="true">·</span>
              <span className={`font-medium ${isLightSurface ? 'text-emerald-700' : 'text-emerald-400'}`}>
                Completed
              </span>
            </>
          )}
        </div>

        <h1 className={`mt-3 text-2xl font-semibold tracking-[-0.015em] sm:text-3xl ${tokens.textPrimary}`}>
          {stripBackticks(lesson.title)}
        </h1>
        <p className={`mt-3 max-w-2xl text-base leading-relaxed ${tokens.textSecondary}`}>
          <InlineCodeText text={lesson.summary} />
        </p>

        {/* Lesson Sections */}
        <div className="mt-8 space-y-8">
          {lesson.sections.map((section) => (
            <section key={section.heading}>
              <h2 className={`text-lg font-semibold ${tokens.textPrimary}`}>
                {stripBackticks(section.heading)}
              </h2>
              <p className={`mt-2.5 max-w-[68ch] text-[15px] leading-7 ${tokens.textSecondary}`}>
                <InlineCodeText text={section.body} />
              </p>

              {section.code && (
                <CodeBlock code={section.code} caption={section.codeCaption} />
              )}

              {section.callout && (
                <div
                  className={`mt-4 rounded-xl border p-4 ${tokens.surfaceMuted} ${tokens.border}`}
                >
                  <p className={`text-sm font-semibold ${tokens.textPrimary}`}>
                    {stripBackticks(section.callout.title)}
                  </p>
                  <p className={`mt-1 text-sm leading-relaxed ${tokens.textSecondary}`}>
                    <InlineCodeText text={section.callout.detail} />
                  </p>
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Interactive Ownership Memory Visualizer */}
        {lesson.hasOwnershipVisualizer && (
          <OwnershipVisualizer appearance={appearance} />
        )}

        {/* Rust Fact Callout */}
        <section
          aria-label="Rust fact"
          className={`mt-8 rounded-xl border p-5 ${tokens.surfaceMuted} ${tokens.border}`}
        >
          <div className="flex items-center gap-2">
            <Info className={`h-4 w-4 shrink-0 ${tokens.accentText}`} />
            <h2 className={`text-xs font-semibold uppercase tracking-[0.06em] ${tokens.textPrimary}`}>
              Rust Fact
            </h2>
          </div>
          <p className={`mt-2 max-w-[66ch] text-sm leading-6 ${tokens.textSecondary}`}>
            <InlineCodeText text={lesson.rustFact} />
          </p>
        </section>

        {/* Interactive Quick Fact Check Quiz */}
        <section
          aria-label="Lesson quick check quiz"
          className={`mt-10 border-t pt-8 ${tokens.border}`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className={`text-xs font-medium ${tokens.accentText}`}>
                Quick Check · +{QUICK_QUIZ_XP} XP
              </p>
              <h2 className={`mt-1 text-lg font-semibold ${tokens.textPrimary}`}>
                Check Your Understanding
              </h2>
            </div>
            {isQuickQuizDone && (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                  isLightSurface ? 'text-emerald-700' : 'text-emerald-400'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Passed</span>
              </span>
            )}
          </div>

          <p className={`mt-2.5 max-w-[68ch] text-sm font-medium leading-relaxed ${tokens.textPrimary}`}>
            <InlineCodeText text={lesson.quickQuiz.question} />
          </p>

          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            {lesson.quickQuiz.options.map((option, idx) => {
              const isSelected = selectedQuizOption === idx;
              const isCorrectOption = idx === lesson.quickQuiz.correctIndex;

              let optionStyle =
                appearance === 'obsidian'
                  ? 'border-white/10 bg-[#0D0D10] text-zinc-200 hover:border-white/25 hover:bg-white/[0.04]'
                  : 'border-zinc-200 bg-white text-zinc-800 hover:border-zinc-400 hover:bg-zinc-50';

              if (isSelected && isCorrectOption) {
                optionStyle = isLightSurface
                  ? 'border-emerald-600/45 bg-emerald-500/10 text-emerald-950 font-medium'
                  : 'border-emerald-500/50 bg-emerald-500/15 text-emerald-100 font-medium';
              } else if (isSelected && !isCorrectOption) {
                optionStyle = isLightSurface
                  ? 'border-rose-600/45 bg-rose-500/10 text-rose-950 font-medium'
                  : 'border-rose-500/50 bg-rose-500/15 text-rose-100 font-medium';
              }

              return (
                <button
                  key={`${lesson.id}-q-${idx}`}
                  type="button"
                  onClick={() => handleSelectQuizOption(idx)}
                  aria-pressed={isSelected}
                  className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${optionStyle}`}
                >
                  <span
                    className={`mt-0.5 font-mono text-xs font-semibold ${
                      isSelected && isCorrectOption
                        ? isLightSurface
                          ? 'text-emerald-700'
                          : 'text-emerald-400'
                        : isSelected && !isCorrectOption
                          ? isLightSurface
                            ? 'text-rose-700'
                            : 'text-rose-400'
                          : tokens.textMuted
                    }`}
                  >
                    {OPTION_LETTERS[idx] ?? idx + 1}
                  </span>
                  <span className="leading-snug">
                    <InlineCodeText text={option} />
                  </span>
                </button>
              );
            })}
          </div>

          {(isQuizCorrect || isQuizWrong) && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-3.5 rounded-xl border p-4 text-sm ${
                isQuizCorrect
                  ? 'border-emerald-500/30 bg-emerald-500/10'
                  : 'border-rose-500/30 bg-rose-500/10'
              }`}
            >
              <p
                className={`text-xs font-semibold ${
                  isQuizCorrect
                    ? isLightSurface
                      ? 'text-emerald-800'
                      : 'text-emerald-400'
                    : isLightSurface
                      ? 'text-rose-800'
                      : 'text-rose-400'
                }`}
              >
                {isQuizCorrect
                  ? 'Correct — great grasp of the concept.'
                  : 'Not quite — review the lesson above and try another option.'}
              </p>
              {isQuizCorrect && (
                <p className={`mt-1.5 text-xs leading-relaxed ${tokens.textSecondary}`}>
                  <InlineCodeText text={lesson.quickQuiz.explanation} />
                </p>
              )}
            </div>
          )}
        </section>

        {/* Interactive Inline Practice Exercise */}
        <section
          aria-label="Lesson practice exercise"
          className={`mt-10 border-t pt-8 ${tokens.border}`}
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className={`text-xs font-medium ${tokens.accentText}`}>
                Hands-On Exercise · +{lesson.exercise.xpReward} XP
              </p>
              <h2 className={`mt-1 text-lg font-semibold ${tokens.textPrimary}`}>
                Try It Yourself
              </h2>
            </div>
            {isExerciseDone && (
              <span
                className={`inline-flex items-center gap-1.5 text-xs font-medium ${
                  isLightSurface ? 'text-emerald-700' : 'text-emerald-400'
                }`}
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>Verified</span>
              </span>
            )}
          </div>

          <p className={`mt-2.5 text-sm leading-relaxed ${tokens.textSecondary}`}>
            <InlineCodeText text={lesson.exercise.prompt} />
          </p>

          <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0D0D10]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
              <span className="font-mono text-xs text-zinc-400">main.rs</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCode(lesson.exercise.starterCode);
                    setEvalResult(null);
                  }}
                  className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowSolution((prev) => !prev)}
                  className="inline-flex items-center gap-1 rounded-md px-2.5 py-1 text-xs text-zinc-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{showSolution ? 'Hide Solution' : 'Solution'}</span>
                </button>
              </div>
            </div>

            <label htmlFor="lesson-code-editor" className="sr-only">
              Rust exercise code editor
            </label>
            <textarea
              id="lesson-code-editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Tab') {
                  e.preventDefault();
                  const target = e.currentTarget;
                  const start = target.selectionStart;
                  const end = target.selectionEnd;
                  const next = `${code.slice(0, start)}    ${code.slice(end)}`;
                  setCode(next);
                  window.requestAnimationFrame(() => {
                    target.selectionStart = start + 4;
                    target.selectionEnd = start + 4;
                  });
                }
              }}
              spellCheck={false}
              rows={8}
              className="code-editor custom-scrollbar block w-full resize-y bg-[#0D0D10] p-4 text-[13px] leading-6 text-zinc-100 focus:outline-none"
            />
          </div>

          {showSolution && (
            <div className="mt-3">
              <CodeBlock code={lesson.exercise.solution} caption="Reference Solution" />
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleRunExercise}
              className={`inline-flex h-10 items-center gap-2 rounded-xl px-4 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${tokens.primaryBtn}`}
            >
              <Play className="h-4 w-4" />
              <span>Run & Verify</span>
            </button>

            <div className="flex items-center gap-3">
              {!isLessonDone && (
                <button
                  type="button"
                  onClick={() => onCompleteLesson(lesson.id, lesson.xpReward)}
                  className={`inline-flex h-10 items-center rounded-xl px-4 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${tokens.secondaryBtn}`}
                >
                  Mark Lesson Complete
                </button>
              )}
              {nextLesson && (
                <button
                  type="button"
                  onClick={() => onSelectLesson(nextLesson.id)}
                  className={`inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${tokens.secondaryBtn}`}
                >
                  <span>Next Lesson</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Compiler Output / Verification Feedback */}
          {evalResult && (
            <div
              role="status"
              aria-live="polite"
              className={`mt-4 rounded-xl border p-4 text-sm ${
                evalResult.passed
                  ? 'border-emerald-500/30 bg-emerald-500/10'
                  : 'border-rose-500/30 bg-rose-500/10'
              }`}
            >
              {evalResult.passed ? (
                <div>
                  <p
                    className={`font-semibold ${
                      isLightSurface ? 'text-emerald-800' : 'text-emerald-400'
                    }`}
                  >
                    Compiled cleanly — all checks passed
                  </p>
                  <pre className="custom-scrollbar mt-2 overflow-x-auto rounded-lg bg-[#0D0D10] px-3 py-2 font-mono text-xs text-zinc-100">
                    {evalResult.simulatedOutput}
                  </pre>
                </div>
              ) : (
                <div>
                  <p
                    className={`font-mono text-xs font-semibold ${
                      isLightSurface ? 'text-rose-800' : 'text-rose-400'
                    }`}
                  >
                    error[{evalResult.failedRule?.errorCode}]: {evalResult.failedRule?.errorMessage}
                  </p>
                  <p className={`mt-2 text-xs ${tokens.textSecondary}`}>
                    Hint: {evalResult.failedRule?.hint}
                  </p>
                </div>
              )}
            </div>
          )}
        </section>
      </article>
    </div>
  );
}
