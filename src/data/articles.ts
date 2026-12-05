import type { RustArticle } from '../types/rust';
import { RUST_ARTICLES_PART_1 } from './articlesPart1';
import { RUST_ARTICLES_PART_2 } from './articlesPart2';

export const HERO_ARCHITECTURE_IMAGE = '/src/assets/images/hero_rust_architecture_1796468231939.jpg';

export const RUST_ARTICLES: RustArticle[] = [
  ...RUST_ARTICLES_PART_1,
  ...RUST_ARTICLES_PART_2,
];
