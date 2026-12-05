import type { RustModule } from '../types/rust';
import { RUST_MODULES_PART_1 } from './lessonsPart1';
import { RUST_MODULES_PART_2 } from './lessonsPart2';

export const RUST_MODULES: RustModule[] = [
  ...RUST_MODULES_PART_1,
  ...RUST_MODULES_PART_2,
];

export const ALL_LESSONS = RUST_MODULES.flatMap((m) => m.lessons);
