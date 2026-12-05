import type { CodeCheckRule, CodeEvaluationResult } from '../types/rust';

export interface CodeToken {
  type: 'keyword' | 'type' | 'string' | 'number' | 'comment' | 'macro' | 'plain';
  text: string;
}

const RUST_KEYWORDS = new Set([
  'fn',
  'let',
  'mut',
  'const',
  'pub',
  'struct',
  'enum',
  'impl',
  'trait',
  'for',
  'in',
  'while',
  'loop',
  'if',
  'else',
  'match',
  'return',
  'use',
  'mod',
  'move',
  'ref',
  'true',
  'false',
  'as',
  'where',
  'async',
  'await',
]);

const RUST_TYPES = new Set([
  'i8',
  'i16',
  'i32',
  'i64',
  'i128',
  'isize',
  'u8',
  'u16',
  'u32',
  'u64',
  'u128',
  'usize',
  'f32',
  'f64',
  'bool',
  'char',
  'str',
  'String',
  'Vec',
  'Option',
  'Result',
  'Some',
  'None',
  'Ok',
  'Err',
  'Self',
  'HashMap',
  'Box',
]);

export function checkBalancedDelimiters(code: string): { ok: boolean; detail?: string } {
  const stack: string[] = [];
  const pairs: Record<string, string> = { ')': '(', '}': '{', ']': '[' };
  let inString = false;
  let escaped = false;

  for (let i = 0; i < code.length; i += 1) {
    const ch = code[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === '"') {
        inString = false;
      }
      continue;
    }

    if (ch === '/' && code[i + 1] === '/') {
      while (i < code.length && code[i] !== '\n') {
        i += 1;
      }
      continue;
    }

    if (ch === '"') {
      inString = true;
      continue;
    }

    if (ch === '(' || ch === '{' || ch === '[') {
      stack.push(ch);
    } else if (ch === ')' || ch === '}' || ch === ']') {
      const top = stack.pop();
      if (top !== pairs[ch]) {
        return { ok: false, detail: `Unexpected closing delimiter '${ch}'.` };
      }
    }
  }

  if (inString) {
    return { ok: false, detail: 'Unterminated double-quoted string literal.' };
  }

  if (stack.length > 0) {
    const missing = stack[stack.length - 1];
    return { ok: false, detail: `Unclosed delimiter '${missing}'.` };
  }

  return { ok: true };
}

export function stripRustComments(code: string): string {
  return code
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .map((line) => {
      let inStr = false;
      for (let i = 0; i < line.length; i += 1) {
        if (line[i] === '"' && line[i - 1] !== '\\') {
          inStr = !inStr;
        }
        if (!inStr && line[i] === '/' && line[i + 1] === '/') {
          return line.slice(0, i);
        }
      }
      return line;
    })
    .join('\n');
}

export function evaluateRustCode(
  source: string,
  rules: CodeCheckRule[],
  expectedOutput: string
): CodeEvaluationResult {
  const trimmed = source.trim();
  if (!trimmed) {
    return {
      passed: false,
      passedRules: [],
      failedRule: {
        label: 'Non-empty Rust source',
        errorCode: 'E0601',
        errorMessage: 'Source buffer is empty — write your Rust code before checking.',
        hint: 'Start from the template or review the requirements checklist.',
      },
    };
  }

  const balance = checkBalancedDelimiters(source);
  if (!balance.ok) {
    return {
      passed: false,
      passedRules: [],
      failedRule: {
        label: 'Balanced syntax delimiters',
        errorCode: 'E0001',
        errorMessage: balance.detail ?? 'Syntax error: unmatched delimiter.',
        hint: 'Check that every `{`, `(`, `[` and `"` has a matching closing character.',
      },
    };
  }

  const cleaned = stripRustComments(source);
  const passedRules: string[] = [];

  for (const rule of rules) {
    let ok = true;
    if (rule.type === 'balancedBraces') {
      ok = balance.ok;
    } else if (rule.type === 'includes' && rule.pattern) {
      ok = cleaned.includes(rule.pattern);
    } else if (rule.type === 'notIncludes' && rule.pattern) {
      ok = !cleaned.includes(rule.pattern);
    } else if (rule.type === 'regex' && rule.pattern) {
      const regex = new RegExp(rule.pattern, rule.flags ?? 'm');
      ok = regex.test(cleaned);
    }

    if (!ok) {
      return {
        passed: false,
        passedRules,
        failedRule: {
          label: rule.label,
          errorCode: rule.errorCode,
          errorMessage: rule.errorMessage,
          hint: rule.hint,
        },
      };
    }

    passedRules.push(rule.label);
  }

  return {
    passed: true,
    passedRules,
    simulatedOutput: expectedOutput,
  };
}

export function tokenizeRustLine(line: string): CodeToken[] {
  const tokens: CodeToken[] = [];
  let i = 0;

  while (i < line.length) {
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    if (line[i] === '"') {
      let end = i + 1;
      while (end < line.length) {
        if (line[end] === '"' && line[end - 1] !== '\\') {
          end += 1;
          break;
        }
        end += 1;
      }
      tokens.push({ type: 'string', text: line.slice(i, end) });
      i = end;
      continue;
    }

    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z0-9_]/.test(line[i - 1]))) {
      let end = i + 1;
      while (end < line.length && /[0-9_.]/.test(line[end])) {
        end += 1;
      }
      tokens.push({ type: 'number', text: line.slice(i, end) });
      i = end;
      continue;
    }

    if (/[A-Za-z_]/.test(line[i])) {
      let end = i + 1;
      while (end < line.length && /[A-Za-z0-9_]/.test(line[end])) {
        end += 1;
      }
      const word = line.slice(i, end);
      if (line[end] === '!') {
        tokens.push({ type: 'macro', text: `${word}!` });
        i = end + 1;
        continue;
      }
      if (RUST_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (RUST_TYPES.has(word)) {
        tokens.push({ type: 'type', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = end;
      continue;
    }

    let end = i + 1;
    while (
      end < line.length &&
      line[end] !== '"' &&
      !(line[end] === '/' && line[end + 1] === '/') &&
      !/[A-Za-z0-9_]/.test(line[end])
    ) {
      end += 1;
    }
    tokens.push({ type: 'plain', text: line.slice(i, end) });
    i = end;
  }

  return tokens;
}
