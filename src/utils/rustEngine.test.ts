import test from 'node:test';
import assert from 'node:assert/strict';
import { checkBalancedDelimiters, evaluateRustCode, tokenizeRustLine } from './rustEngine';
import { ALL_LESSONS, RUST_MODULES } from '../data/lessons';
import { RUST_CHALLENGES } from '../data/challenges';
import { RUST_ARTICLES } from '../data/articles';
import { RUST_QUIZZES } from '../data/quizzes';

test('checkBalancedDelimiters validates balanced and unbalanced Rust snippets', () => {
  assert.equal(checkBalancedDelimiters('fn main() { let s = "hi { )"; }').ok, true);
  assert.equal(checkBalancedDelimiters('fn main() { let x = (1 + 2; }').ok, false);
  assert.equal(checkBalancedDelimiters('fn main() { let s = "unterminated; }').ok, false);
});

test('evaluateRustCode rejects empty source and unmatched braces', () => {
  const emptyResult = evaluateRustCode('   ', [], 'ok');
  assert.equal(emptyResult.passed, false);
  assert.equal(emptyResult.failedRule?.errorCode, 'E0601');

  const braceResult = evaluateRustCode('fn main() {', [], 'ok');
  assert.equal(braceResult.passed, false);
  assert.equal(braceResult.failedRule?.errorCode, 'E0001');
});

test('curriculum has 10 modules with at least 5 lessons each, including facts and quick quizzes', () => {
  assert.equal(RUST_MODULES.length, 10);
  assert.equal(ALL_LESSONS.length, 50);

  for (const mod of RUST_MODULES) {
    assert.ok(
      mod.lessons.length >= 5,
      `Module ${mod.id} should have at least 5 lessons (found ${mod.lessons.length})`
    );
  }

  for (const lesson of ALL_LESSONS) {
    assert.ok(
      lesson.rustFact.trim().length > 20,
      `Lesson ${lesson.id} must include a meaningful rustFact`
    );
    assert.ok(
      lesson.quickQuiz.question.trim().length > 10,
      `Lesson ${lesson.id} must include a quickQuiz question`
    );
    assert.ok(
      lesson.quickQuiz.options.length >= 3,
      `Lesson ${lesson.id} quickQuiz must have at least 3 options`
    );
    assert.ok(
      lesson.quickQuiz.correctIndex >= 0 &&
        lesson.quickQuiz.correctIndex < lesson.quickQuiz.options.length,
      `Lesson ${lesson.id} quickQuiz correctIndex out of range`
    );
    assert.ok(
      lesson.quickQuiz.explanation.trim().length > 15,
      `Lesson ${lesson.id} quickQuiz must include an explanation`
    );
  }
});

test('all lesson exercise solutions pass and starter templates fail', () => {
  for (const lesson of ALL_LESSONS) {
    const starterRes = evaluateRustCode(
      lesson.exercise.starterCode,
      lesson.exercise.rules,
      lesson.exercise.expectedOutput
    );
    assert.equal(
      starterRes.passed,
      false,
      `Starter code for lesson ${lesson.id} should not already pass`
    );

    const solutionRes = evaluateRustCode(
      lesson.exercise.solution,
      lesson.exercise.rules,
      lesson.exercise.expectedOutput
    );
    assert.equal(
      solutionRes.passed,
      true,
      `Solution for lesson ${lesson.id} failed: ${solutionRes.failedRule?.errorMessage}`
    );
    assert.equal(solutionRes.simulatedOutput, lesson.exercise.expectedOutput);
  }
});

test('all 20 coding challenge solutions pass and starter templates fail', () => {
  assert.ok(
    RUST_CHALLENGES.length >= 20,
    `Expected at least 20 challenges, found ${RUST_CHALLENGES.length}`
  );
  for (const challenge of RUST_CHALLENGES) {
    const starterRes = evaluateRustCode(
      challenge.starterCode,
      challenge.rules,
      challenge.expectedOutput
    );
    assert.equal(
      starterRes.passed,
      false,
      `Starter code for challenge ${challenge.id} should fail before editing`
    );

    const solutionRes = evaluateRustCode(
      challenge.solution,
      challenge.rules,
      challenge.expectedOutput
    );
    assert.equal(
      solutionRes.passed,
      true,
      `Solution for challenge ${challenge.id} failed: ${solutionRes.failedRule?.errorMessage}`
    );
    assert.equal(solutionRes.simulatedOutput, challenge.expectedOutput);
  }
});

test('article library has 50+ authentic articles spanning Beginner to Advanced', () => {
  assert.ok(
    RUST_ARTICLES.length >= 50,
    `Expected at least 50 articles, found ${RUST_ARTICLES.length}`
  );
  const ids = new Set<string>();
  const levels = new Set<string>();

  for (const art of RUST_ARTICLES) {
    assert.equal(ids.has(art.id), false, `Duplicate article id: ${art.id}`);
    ids.add(art.id);
    levels.add(art.level);
    assert.ok(art.title.trim().length > 8);
    assert.ok(art.keyTakeaways.length >= 2);
    assert.ok(art.sections.length >= 1);
  }

  assert.equal(levels.has('Beginner'), true);
  assert.equal(levels.has('Intermediate'), true);
  assert.equal(levels.has('Advanced'), true);
  assert.equal(
    RUST_ARTICLES.some((a) => a.id === 'art-what-is-rust'),
    true
  );
  assert.equal(
    RUST_ARTICLES.some((a) => a.id === 'art-who-made-rust'),
    true
  );
  assert.equal(
    RUST_ARTICLES.some((a) => a.id === 'art-how-rust-is-built'),
    true
  );
});

test('quiz library has 16 topic quizzes with valid questions and answers', () => {
  assert.ok(
    RUST_QUIZZES.length >= 16,
    `Expected at least 16 quizzes, found ${RUST_QUIZZES.length}`
  );
  for (const quiz of RUST_QUIZZES) {
    assert.ok(quiz.questions.length >= 4, `Quiz ${quiz.id} should have at least 4 questions`);
    for (const q of quiz.questions) {
      assert.ok(q.options.length >= 3);
      assert.ok(q.correctIndex >= 0 && q.correctIndex < q.options.length);
      assert.ok(q.explanation.trim().length > 10);
    }
  }
});

test('tokenizeRustLine highlights keywords, types, macros, strings, and comments', () => {
  const tokens = tokenizeRustLine('let mut count: i32 = 42; println!("ok"); // note');
  assert.equal(tokens.some((t) => t.type === 'keyword' && t.text === 'let'), true);
  assert.equal(tokens.some((t) => t.type === 'keyword' && t.text === 'mut'), true);
  assert.equal(tokens.some((t) => t.type === 'type' && t.text === 'i32'), true);
  assert.equal(tokens.some((t) => t.type === 'number' && t.text === '42'), true);
  assert.equal(tokens.some((t) => t.type === 'macro' && t.text === 'println!'), true);
  assert.equal(tokens.some((t) => t.type === 'string' && t.text === '"ok"'), true);
  assert.equal(tokens.some((t) => t.type === 'comment' && t.text === '// note'), true);
});
