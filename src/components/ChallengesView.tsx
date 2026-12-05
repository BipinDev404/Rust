import { useEffect, useState } from 'react';
import { Check, CheckCircle2, Eye, HelpCircle, Play, RotateCcw } from 'lucide-react';
import type { AppearanceMode, CodeEvaluationResult, RustChallenge, UserProgress } from '../types/rust';
import { evaluateRustCode } from '../utils/rustEngine';
import { getThemeTokens } from '../utils/themeTokens';
import { InlineCodeText } from './InlineCodeText';

interface ChallengesViewProps {
  challenges: RustChallenge[];
  progress: UserProgress;
  appearance: AppearanceMode;
  onCompleteChallenge: (challengeId: string, xpReward: number) => void;
}

const CATEGORIES = [
  'All',
  'Syntax',
  'Ownership',
  'Control Flow',
  'Enums & Safety',
  'Collections',
  'Traits & Generics',
] as const;

export function ChallengesView({
  challenges,
  progress,
  appearance,
  onCompleteChallenge,
}: ChallengesViewProps) {
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('All');
  const [selectedId, setSelectedId] = useState<string>(challenges[0].id);
  const [revealedHints, setRevealedHints] = useState<number>(0);
  const [showSolution, setShowSolution] = useState(false);
  const [evalResult, setEvalResult] = useState<CodeEvaluationResult | null>(null);

  const tokens = getThemeTokens(appearance);
  const isDarkPage = appearance !== 'porcelain';

  const filtered =
    category === 'All'
      ? challenges
      : challenges.filter((c) => c.category === category);

  const activeChallenge =
    filtered.find((c) => c.id === selectedId) ?? filtered[0] ?? challenges[0];

  const [code, setCode] = useState(activeChallenge.starterCode);

  useEffect(() => {
    setCode(activeChallenge.starterCode);
    setEvalResult(null);
    setRevealedHints(0);
    setShowSolution(false);
  }, [activeChallenge.id, activeChallenge.starterCode]);

  const isSolved = progress.completedChallengeIds.includes(activeChallenge.id);

  const handleRun = () => {
    const res = evaluateRustCode(
      code,
      activeChallenge.rules,
      activeChallenge.expectedOutput
    );
    setEvalResult(res);
    if (res.passed) {
      onCompleteChallenge(activeChallenge.id, activeChallenge.xpReward);
    }
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Header & Interactive Category Filter */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={`font-mono text-xs tabular-nums ${tokens.accentText}`}>
            {challenges.length} Hands-On Challenges · {progress.completedChallengeIds.length} solved
          </p>
          <h1
            className={`mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl ${
              isDarkPage ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Coding Challenges
          </h1>
          <p className={`mt-1.5 text-sm ${isDarkPage ? 'text-zinc-400' : 'text-zinc-600'}`}>
            Practice Rust syntax, ownership, lifetimes, traits, and collections with instant compiler diagnostics.
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter challenges by category"
          className={`no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-xl p-1 sm:flex-wrap ${tokens.segmentTrack}`}
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCategory(cat);
                  const nextList =
                    cat === 'All'
                      ? challenges
                      : challenges.filter((c) => c.category === cat);
                  if (nextList[0]) setSelectedId(nextList[0].id);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? tokens.segmentActive : tokens.segmentInactive
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Challenge Selector Strip + Two-Zone Coding Dojo */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Column: Active Brief First (Above the Fold) + Challenge Queue */}
        <div className="space-y-6 lg:col-span-5">
          {/* Active Challenge Brief */}
          <section className={`rounded-2xl border p-6 ${tokens.surface} ${tokens.border}`}>
            <div className="flex items-center justify-between gap-2">
              <span className={`text-xs font-medium ${tokens.accentText}`}>
                {activeChallenge.category} · {activeChallenge.estimatedMin} min · +
                {activeChallenge.xpReward} XP
              </span>
              {isSolved && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-500">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Solved</span>
                </span>
              )}
            </div>

            <h2 className={`mt-2 text-xl font-semibold ${tokens.textPrimary}`}>
              {activeChallenge.title}
            </h2>
            <p className={`mt-2.5 text-sm leading-relaxed ${tokens.textSecondary}`}>
              <InlineCodeText text={activeChallenge.description} />
            </p>

            <h3 className={`mt-5 text-xs font-semibold ${tokens.textPrimary}`}>
              Requirements
            </h3>
            <ul className={`mt-2 space-y-2 text-sm ${tokens.textSecondary}`}>
              {activeChallenge.requirements.map((req) => (
                <li key={req} className="flex items-start gap-2">
                  <span aria-hidden="true" className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${tokens.accentBg}`} />
                  <span>
                    <InlineCodeText text={req} />
                  </span>
                </li>
              ))}
            </ul>

            {/* Progressive Hints */}
            <div className="mt-5 border-t pt-4 border-current/10">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() =>
                    setRevealedHints((h) => Math.min(activeChallenge.hints.length, h + 1))
                  }
                  disabled={revealedHints >= activeChallenge.hints.length}
                  className={`inline-flex items-center gap-1.5 text-xs font-medium transition-colors cursor-pointer disabled:opacity-45 ${tokens.textSecondary} hover:underline`}
                >
                  <HelpCircle className="h-3.5 w-3.5" />
                  <span>
                    {revealedHints < activeChallenge.hints.length
                      ? `Reveal Hint (${revealedHints}/${activeChallenge.hints.length})`
                      : 'All hints revealed'}
                  </span>
                </button>
              </div>

              {revealedHints > 0 && (
                <div className="mt-3 space-y-2">
                  {activeChallenge.hints.slice(0, revealedHints).map((hint, idx) => (
                    <p
                      key={idx}
                      className={`rounded-lg border px-3.5 py-2.5 text-xs leading-relaxed ${tokens.surfaceMuted} ${tokens.border} ${tokens.textSecondary}`}
                    >
                      Hint {idx + 1}: <InlineCodeText text={hint} />
                    </p>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Challenge Queue */}
          <div className={`overflow-hidden rounded-2xl border ${tokens.surface} ${tokens.border}`}>
            <div className={`flex items-center justify-between border-b px-5 py-3 ${tokens.border}`}>
              <span className={`text-xs font-semibold ${tokens.textPrimary}`}>
                Challenge Queue
              </span>
              <span className={`font-mono text-xs tabular-nums ${tokens.textMuted}`}>
                {filtered.length} tasks
              </span>
            </div>
            <div className={`custom-scrollbar max-h-[380px] overflow-y-auto divide-y ${tokens.divide}`}>
              {filtered.map((ch) => {
                const selected = ch.id === activeChallenge.id;
                const solved = progress.completedChallengeIds.includes(ch.id);
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setSelectedId(ch.id)}
                    className={`flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left transition-colors cursor-pointer ${
                      selected
                        ? appearance === 'obsidian'
                          ? 'bg-white text-zinc-950'
                          : 'bg-zinc-950 text-white'
                        : appearance === 'obsidian'
                          ? 'hover:bg-white/[0.04]'
                          : 'hover:bg-zinc-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{ch.title}</p>
                      <p
                        className={`mt-0.5 text-xs ${
                          selected
                            ? appearance === 'obsidian'
                              ? 'text-zinc-600'
                              : 'text-zinc-300'
                            : tokens.textMuted
                        }`}
                      >
                        {ch.category} · {ch.difficulty} · +{ch.xpReward} XP
                      </p>
                    </div>
                    {solved && (
                      <Check
                        aria-label="Challenge solved"
                        className="h-4 w-4 shrink-0 text-emerald-500"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Rust Code Editor & Output Diagnostics */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D0D10]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-3">
              <span className="font-mono text-xs text-zinc-400">
                src/main.rs · {code.split('\n').length} lines
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setCode(activeChallenge.starterCode);
                    setEvalResult(null);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowSolution((s) => !s);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs text-zinc-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>{showSolution ? 'Hide Solution' : 'Inspect Solution'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleRun}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-1.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-zinc-200 cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Run & Check</span>
                </button>
              </div>
            </div>

            <label htmlFor="challenge-code-editor" className="sr-only">
              Rust challenge code editor
            </label>
            <textarea
              id="challenge-code-editor"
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
              rows={13}
              className="code-editor custom-scrollbar block w-full resize-y bg-[#0D0D10] p-5 text-[13px] leading-6 text-zinc-100 focus:outline-none"
            />
          </div>

          {showSolution && (
            <div className="rounded-2xl border border-white/10 bg-[#0D0D10] p-5 text-zinc-100">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-zinc-400">Reference Solution</span>
                <button
                  type="button"
                  onClick={() => {
                    setCode(activeChallenge.solution);
                    setShowSolution(false);
                  }}
                  className="text-xs font-medium text-[#F08250] hover:underline cursor-pointer"
                >
                  Load into editor
                </button>
              </div>
              <pre className="custom-scrollbar mt-3 overflow-x-auto font-mono text-xs leading-6 text-zinc-200">
                <code>{activeChallenge.solution}</code>
              </pre>
            </div>
          )}

          {/* Diagnostics & Test Output Panel */}
          <section
            aria-label="Compiler diagnostics and test output"
            aria-live="polite"
            className={`rounded-2xl border p-6 ${tokens.surface} ${tokens.border}`}
          >
            <div className="flex items-center justify-between">
              <h3 className={`text-sm font-semibold ${tokens.textPrimary}`}>
                Verification Output
              </h3>
              <span className={`font-mono text-xs tabular-nums ${tokens.textMuted}`}>
                {evalResult
                  ? `${evalResult.passedRules.length}/${activeChallenge.rules.length} checks`
                  : `${activeChallenge.rules.length} checks ready`}
              </span>
            </div>

            {!evalResult ? (
              <p className={`mt-3 text-sm ${tokens.textMuted}`}>
                Edit the Rust code above and select <strong>Run & Check</strong> to validate syntax, borrowing rules, and output.
              </p>
            ) : evalResult.passed ? (
              <div className="mt-4 space-y-3">
                <p className="text-sm font-semibold text-emerald-500">
                  Success — All {activeChallenge.rules.length} checks passed (+{activeChallenge.xpReward} XP)
                </p>
                <div className="rounded-xl bg-[#0D0D10] p-4 font-mono text-xs text-zinc-100">
                  <p className="text-zinc-500">stdout</p>
                  <pre className="mt-1.5 whitespace-pre-wrap">{evalResult.simulatedOutput}</pre>
                </div>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-4">
                  <p className="font-mono text-xs font-semibold text-rose-500">
                    error[{evalResult.failedRule?.errorCode}]: {evalResult.failedRule?.errorMessage}
                  </p>
                  <p className={`mt-2 text-xs leading-relaxed ${tokens.textSecondary}`}>
                    Suggestion: {evalResult.failedRule?.hint}
                  </p>
                </div>
                {evalResult.passedRules.length > 0 && (
                  <p className={`text-xs ${tokens.textMuted}`}>
                    Passed before error: {evalResult.passedRules.join(' · ')}
                  </p>
                )}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
