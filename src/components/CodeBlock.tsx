import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { tokenizeRustLine } from '../utils/rustEngine';

interface CodeBlockProps {
  code: string;
  caption?: string;
}

export function CodeBlock({ code, caption }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const lines = code.trimEnd().split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const tokenClass = (type: ReturnType<typeof tokenizeRustLine>[number]['type']) => {
    switch (type) {
      case 'keyword':
        return 'text-[#F08250] font-medium';
      case 'type':
        return 'text-zinc-100 font-medium';
      case 'macro':
        return 'text-[#E5B567]';
      case 'string':
        return 'text-[#9AD1A8]';
      case 'number':
        return 'text-[#9CC3F5]';
      case 'comment':
        return 'text-zinc-500 italic';
      default:
        return 'text-zinc-200';
    }
  };

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-white/10 bg-[#0D0D10] text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span className="text-xs font-medium text-zinc-400">
          {caption ?? 'Rust Example'}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy Rust code"
          className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-400" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="custom-scrollbar overflow-x-auto p-4 text-[13px] leading-6">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="flex gap-4">
              <span
                aria-hidden="true"
                className="w-6 shrink-0 select-none text-right text-zinc-600 tabular-nums"
              >
                {idx + 1}
              </span>
              <span className="min-w-0">
                {line.length === 0 ? (
                  '\u00A0'
                ) : (
                  tokenizeRustLine(line).map((tok, tIdx) => (
                    <span key={tIdx} className={tokenClass(tok.type)}>
                      {tok.text}
                    </span>
                  ))
                )}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
}
