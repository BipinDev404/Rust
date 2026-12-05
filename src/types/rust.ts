export type AppTab = 'dashboard' | 'lessons' | 'challenges' | 'quizzes' | 'articles';

export type AppearanceMode = 'obsidian' | 'porcelain' | 'contrast';

export type Difficulty = 'Beginner' | 'Intermediate' | 'Core Concept';

export interface CodeCheckRule {
  id: string;
  label: string;
  type: 'includes' | 'regex' | 'notIncludes' | 'balancedBraces';
  pattern?: string;
  flags?: string;
  errorCode: string;
  errorMessage: string;
  hint: string;
}

export interface InlineExercise {
  prompt: string;
  starterCode: string;
  solution: string;
  expectedOutput: string;
  xpReward: number;
  rules: CodeCheckRule[];
}

export interface LessonSection {
  heading: string;
  body: string;
  code?: string;
  codeCaption?: string;
  callout?: {
    title: string;
    detail: string;
  };
}

export interface LessonQuickQuiz {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface RustLesson {
  id: string;
  moduleId: string;
  order: number;
  title: string;
  summary: string;
  durationMin: number;
  xpReward: number;
  hasOwnershipVisualizer?: boolean;
  rustFact: string;
  quickQuiz: LessonQuickQuiz;
  sections: LessonSection[];
  exercise: InlineExercise;
}

export interface RustModule {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  lessons: RustLesson[];
}

export type ChallengeCategory =
  | 'Syntax'
  | 'Ownership'
  | 'Control Flow'
  | 'Enums & Safety'
  | 'Collections'
  | 'Traits & Generics';

export interface RustChallenge {
  id: string;
  title: string;
  category: ChallengeCategory;
  difficulty: Difficulty;
  xpReward: number;
  estimatedMin: number;
  description: string;
  requirements: string[];
  starterCode: string;
  solution: string;
  expectedOutput: string;
  hints: string[];
  rules: CodeCheckRule[];
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  prompt: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type ContentLevel = 'Beginner' | 'Intermediate' | 'Advanced';

export interface RustQuiz {
  id: string;
  moduleId: string;
  title: string;
  level: ContentLevel;
  description: string;
  xpReward: number;
  questions: QuizQuestion[];
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  code?: string;
  codeTitle?: string;
}

export type ArticleCategory =
  | 'History & Origins'
  | 'Basics & Syntax'
  | 'Memory Model'
  | 'Type System'
  | 'Collections & Iterators'
  | 'Performance'
  | 'Concurrency & Systems';

export interface RustArticle {
  id: string;
  title: string;
  subtitle: string;
  category: ArticleCategory;
  level: ContentLevel;
  readTimeMin: number;
  publishedLabel: string;
  xpReward: number;
  image?: string;
  imageAlt?: string;
  svgDiagram?: 'slices' | 'adt';
  keyTakeaways: string[];
  sections: ArticleSection[];
}

export interface QuizAttempt {
  quizId: string;
  score: number;
  total: number;
  completedAt: string;
}

export interface UserProgress {
  completedLessonIds: string[];
  completedExerciseIds: string[];
  completedQuickQuizIds: string[];
  completedChallengeIds: string[];
  readArticleIds: string[];
  quizAttempts: QuizAttempt[];
  dailyActivity: Record<string, number>; // YYYY-MM-DD -> XP earned that day
  totalXp: number;
  appearance: AppearanceMode;
}

export interface RankInfo {
  level: number;
  title: string;
  minXp: number;
  nextXp: number;
  progressPercent: number;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  unlocked: boolean;
  progressLabel: string;
}

export interface CodeEvaluationResult {
  passed: boolean;
  passedRules: string[];
  failedRule?: {
    label: string;
    errorCode: string;
    errorMessage: string;
    hint: string;
  };
  simulatedOutput?: string;
}
