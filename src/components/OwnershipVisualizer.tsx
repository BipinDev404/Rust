import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import type { AppearanceMode } from '../types/rust';
import { getThemeTokens } from '../utils/themeTokens';
import { InlineCodeText } from './InlineCodeText';

interface VisualizerStep {
  id: number;
  title: string;
  codeLine: string;
  explanation: string;
  stackSlots: Array<{
    name: string;
    status: 'Owner' | 'Moved (Invalid)' | 'Shared Borrow (&T)' | 'Dropped';
    detail: string;
  }>;
  heapState: {
    status: 'Allocated' | 'Freed';
    address: string;
    bytes: string;
    owner: string;
  };
}

const STEPS: VisualizerStep[] = [
  {
    id: 0,
    title: 'Step 1 of 4: Heap Allocation',
    codeLine: 'let s1 = String::from("Rust");',
    explanation:
      '`s1` lives on the stack with a pointer, length (4), and capacity (4). It exclusively owns the heap bytes `"Rust"`.',
    stackSlots: [
      { name: 's1', status: 'Owner', detail: 'ptr: 0x7f40 · len: 4 · cap: 4' },
    ],
    heapState: {
      status: 'Allocated',
      address: '0x7f40',
      bytes: 'R  u  s  t',
      owner: 's1',
    },
  },
  {
    id: 1,
    title: 'Step 2 of 4: Ownership Move',
    codeLine: 'let s2 = s1;',
    explanation:
      'Only the 24-byte stack header copies to `s2`. No heap bytes are duplicated—and Rust marks `s1` invalid to prevent double-free.',
    stackSlots: [
      { name: 's1', status: 'Moved (Invalid)', detail: 'Cannot read or drop' },
      { name: 's2', status: 'Owner', detail: 'ptr: 0x7f40 · len: 4 · cap: 4' },
    ],
    heapState: {
      status: 'Allocated',
      address: '0x7f40',
      bytes: 'R  u  s  t',
      owner: 's2',
    },
  },
  {
    id: 2,
    title: 'Step 3 of 4: Immutable Borrow',
    codeLine: 'let r = &s2;',
    explanation:
      '`r` borrows read-only access to `s2` without taking ownership. Multiple `&T` readers can coexist safely.',
    stackSlots: [
      { name: 's2', status: 'Owner', detail: 'ptr: 0x7f40 · len: 4 · cap: 4' },
      { name: 'r', status: 'Shared Borrow (&T)', detail: 'ref -> s2 (read-only)' },
    ],
    heapState: {
      status: 'Allocated',
      address: '0x7f40',
      bytes: 'R  u  s  t',
      owner: 's2 (borrowed by r)',
    },
  },
  {
    id: 3,
    title: 'Step 4 of 4: Deterministic Drop',
    codeLine: '} // scope ends',
    explanation:
      'When `s2` exits scope, Rust automatically calls `Drop` once and frees `0x7f40`. Zero garbage collector pause.',
    stackSlots: [
      { name: 's2', status: 'Dropped', detail: 'Scope ended' },
    ],
    heapState: {
      status: 'Freed',
      address: '0x7f40',
      bytes: 'Memory reclaimed deterministically',
      owner: 'None',
    },
  },
];

interface OwnershipVisualizerProps {
  appearance: AppearanceMode;
}

export function OwnershipVisualizer({ appearance }: OwnershipVisualizerProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const tokens = getThemeTokens(appearance);
  const step = STEPS[stepIndex];

  return (
    <section
      aria-label="Interactive Ownership Memory Visualizer"
      className={`my-6 rounded-2xl border p-6 ${tokens.surface} ${tokens.border}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 border-b pb-4 border-current/10">
        <div>
          <p className={`text-xs font-medium ${tokens.accentText}`}>
            Interactive Memory Lab
          </p>
          <h4 className={`mt-1 text-lg font-semibold ${tokens.textPrimary}`}>
            {step.title}
          </h4>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            disabled={stepIndex === 0}
            aria-label="Previous ownership step"
            className={`inline-flex h-10 items-center gap-1 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 ${tokens.secondaryBtn}`}
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Previous</span>
          </button>
          <button
            type="button"
            onClick={() => setStepIndex((i) => Math.min(STEPS.length - 1, i + 1))}
            disabled={stepIndex === STEPS.length - 1}
            aria-label="Next ownership step"
            className={`inline-flex h-10 items-center gap-1 rounded-lg px-3.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 ${tokens.primaryBtn}`}
          >
            <span>Next Step</span>
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setStepIndex(0)}
            aria-label="Reset visualizer"
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg transition-colors cursor-pointer ${tokens.secondaryBtn}`}
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Active Code Highlight */}
      <div className="mt-4 rounded-xl bg-[#0D0D10] px-4 py-3 font-mono text-sm text-white">
        <span className="mr-3 text-zinc-500 tabular-nums">0{stepIndex + 1}</span>
        <span className="text-[#F08250]">{step.codeLine}</span>
      </div>

      {/* Two-Column Stack vs Heap Memory Stage */}
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className={`rounded-xl border p-4 ${tokens.surfaceMuted} ${tokens.border}`}>
          <div className="flex items-center justify-between text-xs font-medium">
            <span className={tokens.textPrimary}>Stack Frame (main)</span>
            <span className={tokens.textMuted}>LIFO · Fixed Size</span>
          </div>

          <div className="mt-3 space-y-2.5">
            {step.stackSlots.map((slot) => (
              <div
                key={slot.name}
                className={`rounded-lg border px-3.5 py-2.5 transition-colors ${tokens.surface} ${tokens.border}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <code className={`text-sm font-semibold ${tokens.textPrimary}`}>
                    {slot.name}
                  </code>
                  <span
                    className={`text-xs font-medium ${
                      slot.status === 'Owner'
                        ? 'text-emerald-500'
                        : slot.status === 'Moved (Invalid)'
                          ? 'text-rose-500'
                          : slot.status === 'Shared Borrow (&T)'
                            ? tokens.accentText
                            : tokens.textMuted
                    }`}
                  >
                    {slot.status}
                  </span>
                </div>
                <p className={`mt-1 font-mono text-xs ${tokens.textMuted}`}>
                  {slot.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className={`rounded-xl border p-4 ${tokens.surfaceMuted} ${tokens.border}`}>
          <div className="flex items-center justify-between text-xs font-medium">
            <span className={tokens.textPrimary}>Heap Buffer</span>
            <span
              className={
                step.heapState.status === 'Allocated'
                  ? 'text-emerald-500'
                  : tokens.textMuted
              }
            >
              {step.heapState.status}
            </span>
          </div>

          <div
            className={`mt-3 rounded-lg border px-4 py-4 transition-opacity ${tokens.surface} ${tokens.border} ${
              step.heapState.status === 'Freed' ? 'opacity-60' : 'opacity-100'
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className={`font-mono ${tokens.textMuted}`}>
                Addr {step.heapState.address}
              </span>
              <span className={tokens.textSecondary}>
                Owner: {step.heapState.owner}
              </span>
            </div>
            <div className="mt-3 rounded-md bg-[#0D0D10] px-3 py-2.5 text-center font-mono text-sm tracking-widest text-white">
              {step.heapState.bytes}
            </div>
          </div>

          <p className={`mt-3 text-sm leading-relaxed ${tokens.textSecondary}`}>
            <InlineCodeText text={step.explanation} />
          </p>
        </div>
      </div>

      {/* Step Indicator Strip */}
      <div className="mt-5 flex items-center gap-2" role="tablist" aria-label="Ownership steps">
        {STEPS.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === stepIndex}
            onClick={() => setStepIndex(idx)}
            className={`h-2 flex-1 rounded-full transition-colors cursor-pointer ${
              idx <= stepIndex
                ? tokens.accentBg
                : appearance === 'porcelain'
                  ? 'bg-zinc-200'
                  : 'bg-white/15'
            }`}
            aria-label={`Jump to ${s.title}`}
          />
        ))}
      </div>
    </section>
  );
}
