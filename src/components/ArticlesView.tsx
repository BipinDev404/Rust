import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Search } from 'lucide-react';
import type {
  AppearanceMode,
  ArticleCategory,
  ContentLevel,
  RustArticle,
  UserProgress,
} from '../types/rust';
import { getThemeTokens } from '../utils/themeTokens';
import { CodeBlock } from './CodeBlock';
import { InlineCodeText, stripBackticks } from './InlineCodeText';

interface ArticlesViewProps {
  articles: RustArticle[];
  progress: UserProgress;
  appearance: AppearanceMode;
  onMarkArticleRead: (articleId: string, xpReward: number) => void;
}

const ARTICLE_CATEGORIES: ReadonlyArray<'All' | ArticleCategory> = [
  'All',
  'History & Origins',
  'Basics & Syntax',
  'Memory Model',
  'Type System',
  'Collections & Iterators',
  'Performance',
  'Concurrency & Systems',
];

const ARTICLE_LEVELS: ReadonlyArray<'All' | ContentLevel> = [
  'All',
  'Beginner',
  'Intermediate',
  'Advanced',
];

const PAGE_SIZE = 12;

function ArticleArchitecturalSvg({ variant }: { variant: 'slices' | 'adt' }) {
  if (variant === 'slices') {
    return (
      <svg
        viewBox="0 0 400 240"
        className="h-full w-full bg-[#0D0D10]"
        role="img"
        aria-label="Diagram comparing String fat pointer on stack with UTF-8 heap slice"
      >
        <rect x="28" y="42" width="120" height="156" rx="10" fill="#18181D" stroke="#3F3F46" strokeWidth="1" />
        <text x="44" y="68" fill="#A1A1AA" fontSize="11" fontFamily="JetBrains Mono">Stack · String</text>
        <rect x="44" y="84" width="88" height="26" rx="4" fill="#27272A" />
        <text x="54" y="101" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono">ptr: 0x04</text>
        <rect x="44" y="118" width="88" height="26" rx="4" fill="#27272A" />
        <text x="54" y="135" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono">len: 4</text>
        <rect x="44" y="152" width="88" height="26" rx="4" fill="#27272A" />
        <text x="54" y="169" fill="#F4F4F5" fontSize="11" fontFamily="JetBrains Mono">cap: 4</text>

        <line x1="132" y1="97" x2="226" y2="97" stroke="#E86F38" strokeWidth="1.5" />
        <polygon points="226,93 234,97 226,101" fill="#E86F38" />

        <rect x="236" y="64" width="136" height="112" rx="10" fill="#FAFAFA" />
        <text x="252" y="88" fill="#52525B" fontSize="11" fontFamily="JetBrains Mono">Heap · UTF-8</text>
        <g fontFamily="JetBrains Mono" fontSize="13" fill="#09090B" fontWeight="600">
          <rect x="252" y="102" width="24" height="32" rx="4" fill="#E4E4E7" />
          <text x="260" y="123">R</text>
          <rect x="280" y="102" width="24" height="32" rx="4" fill="#E4E4E7" />
          <text x="288" y="123">u</text>
          <rect x="308" y="102" width="24" height="32" rx="4" fill="#E4E4E7" />
          <text x="316" y="123">s</text>
          <rect x="336" y="102" width="24" height="32" rx="4" fill="#E4E4E7" />
          <text x="344" y="123">t</text>
        </g>
        <text x="252" y="158" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono">&amp;str slice view</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 240"
      className="h-full w-full bg-[#0D0D10]"
      role="img"
      aria-label="Diagram illustrating algebraic enum states with exhaustive pattern matching"
    >
      <rect x="34" y="96" width="96" height="48" rx="8" fill="#FAFAFA" />
      <text x="54" y="124" fill="#09090B" fontSize="12" fontFamily="JetBrains Mono" fontWeight="600">match s</text>

      <path d="M130 120 L185 60 L212 60" fill="none" stroke="#E86F38" strokeWidth="1.5" />
      <path d="M130 120 L212 120" fill="none" stroke="#FAFAFA" strokeWidth="1.5" />
      <path d="M130 120 L185 180 L212 180" fill="none" stroke="#71717A" strokeWidth="1.5" />

      <rect x="214" y="42" width="152" height="36" rx="8" fill="#18181D" stroke="#E86F38" strokeWidth="1" />
      <text x="230" y="64" fill="#FAFAFA" fontSize="11" fontFamily="JetBrains Mono">Draft &#123; items &#125;</text>

      <rect x="214" y="102" width="152" height="36" rx="8" fill="#18181D" stroke="#FAFAFA" strokeWidth="1" />
      <text x="230" y="124" fill="#FAFAFA" fontSize="11" fontFamily="JetBrains Mono">Submitted &#123; id &#125;</text>

      <rect x="214" y="162" width="152" height="36" rx="8" fill="#18181D" stroke="#52525B" strokeWidth="1" />
      <text x="230" y="184" fill="#D4D4D8" fontSize="11" fontFamily="JetBrains Mono">Settled &#123; url &#125;</text>
    </svg>
  );
}

export function ArticlesView({
  articles,
  progress,
  appearance,
  onMarkArticleRead,
}: ArticlesViewProps) {
  const [category, setCategory] = useState<'All' | ArticleCategory>('All');
  const [level, setLevel] = useState<'All' | ContentLevel>('All');
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [showAll, setShowAll] = useState(false);
  const [activeArticleId, setActiveArticleId] = useState<string | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const tokens = getThemeTokens(appearance);
  const isDarkPage = appearance !== 'porcelain';
  const isLightSurface = appearance !== 'obsidian';

  const activeIndex = articles.findIndex((a) => a.id === activeArticleId);
  const activeArticle = activeIndex >= 0 ? articles[activeIndex] : null;
  const prevArticle = activeIndex > 0 ? articles[activeIndex - 1] : null;
  const nextArticle =
    activeIndex >= 0 && activeIndex + 1 < articles.length ? articles[activeIndex + 1] : null;

  const filtered = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesCat = category === 'All' || a.category === category;
      const matchesLevel = level === 'All' || a.level === level;
      const matchesQuery =
        trimmed.length === 0 ||
        a.title.toLowerCase().includes(trimmed) ||
        a.subtitle.toLowerCase().includes(trimmed) ||
        a.category.toLowerCase().includes(trimmed) ||
        a.level.toLowerCase().includes(trimmed) ||
        a.keyTakeaways.some((k) => k.toLowerCase().includes(trimmed));
      return matchesCat && matchesLevel && matchesQuery;
    });
  }, [articles, category, level, query]);

  const openArticle = (id: string) => {
    setActiveArticleId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Full Editorial Reader View
  if (activeArticle) {
    const isRead = progress.readArticleIds.includes(activeArticle.id);
    const imgBroken = Boolean(brokenImages[activeArticle.id]);

    return (
      <div className="mx-auto max-w-3xl pb-16">
        <button
          type="button"
          onClick={() => setActiveArticleId(null)}
          className={`mb-6 inline-flex items-center gap-1.5 text-xs font-medium hover:underline cursor-pointer ${
            isDarkPage ? 'text-zinc-400 hover:text-white' : 'text-zinc-600 hover:text-zinc-950'
          }`}
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Articles ({articles.length})</span>
        </button>

        <article className={`overflow-hidden rounded-2xl border ${tokens.surface} ${tokens.border}`}>
          {activeArticle.image && !imgBroken ? (
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#0D0D10]">
              <img
                src={activeArticle.image}
                alt={activeArticle.imageAlt ?? activeArticle.title}
                referrerPolicy="no-referrer"
                onError={() =>
                  setBrokenImages((prev) => ({ ...prev, [activeArticle.id]: true }))
                }
                className="h-full w-full object-cover"
              />
            </div>
          ) : activeArticle.svgDiagram ? (
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#0D0D10]">
              <ArticleArchitecturalSvg variant={activeArticle.svgDiagram} />
            </div>
          ) : null}

          <div className="p-7 sm:p-11">
            <div className={`flex flex-wrap items-center gap-2 text-xs ${tokens.textMuted}`}>
              <span className={`font-medium ${tokens.accentText}`}>
                {activeArticle.category}
              </span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.level}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.publishedLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{activeArticle.readTimeMin} min read</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">+{activeArticle.xpReward} XP</span>
            </div>

            <h1 className={`mt-3 text-2xl font-semibold tracking-[-0.015em] sm:text-3xl ${tokens.textPrimary}`}>
              {stripBackticks(activeArticle.title)}
            </h1>
            <p className={`mt-3 text-base leading-relaxed ${tokens.textSecondary}`}>
              <InlineCodeText text={activeArticle.subtitle} />
            </p>

            {/* Key Takeaways Summary Box */}
            <div className={`mt-7 rounded-xl border p-5 ${tokens.surfaceMuted} ${tokens.border}`}>
              <h2 className={`text-xs font-semibold ${tokens.textPrimary}`}>
                Key Takeaways
              </h2>
              <ul className={`mt-3 space-y-2 text-sm leading-relaxed ${tokens.textSecondary}`}>
                {activeArticle.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tokens.accentBg}`}
                    />
                    <span>
                      <InlineCodeText text={point} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Essay Body */}
            <div className="mt-9 space-y-8">
              {activeArticle.sections.map((section) => (
                <section key={section.heading}>
                  <h2 className={`text-xl font-semibold ${tokens.textPrimary}`}>
                    {stripBackticks(section.heading)}
                  </h2>
                  <div className="mt-3 space-y-4">
                    {section.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className={`max-w-[66ch] text-[15px] leading-7 ${tokens.textSecondary}`}
                      >
                        <InlineCodeText text={p} />
                      </p>
                    ))}
                  </div>
                  {section.code && (
                    <CodeBlock code={section.code} caption={section.codeTitle} />
                  )}
                </section>
              ))}
            </div>

            {/* Completion Footer */}
            <div
              className={`mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-6 ${tokens.border}`}
            >
              {isRead ? (
                <span
                  className={`inline-flex items-center gap-2 text-sm font-medium ${
                    isLightSurface ? 'text-emerald-700' : 'text-emerald-400'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Marked as read · +{activeArticle.xpReward} XP earned</span>
                </span>
              ) : (
                <p className={`text-sm ${tokens.textMuted}`}>
                  Finished reading? Log this article toward your streak and Systems Scholar milestone.
                </p>
              )}

              <button
                type="button"
                disabled={isRead}
                onClick={() => onMarkArticleRead(activeArticle.id, activeArticle.xpReward)}
                className={`inline-flex h-10 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-default whitespace-nowrap shrink-0 ${tokens.primaryBtn}`}
              >
                <span>{isRead ? 'Completed' : `Mark as Read (+${activeArticle.xpReward} XP)`}</span>
              </button>
            </div>

            {/* Sequential Article Navigation */}
            <div className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${tokens.border}`}>
              {prevArticle ? (
                <button
                  type="button"
                  onClick={() => openArticle(prevArticle.id)}
                  className={`inline-flex items-center gap-2 text-xs font-medium hover:underline cursor-pointer ${tokens.textSecondary}`}
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span className="max-w-[240px] truncate">{stripBackticks(prevArticle.title)}</span>
                </button>
              ) : (
                <span />
              )}
              {nextArticle && (
                <button
                  type="button"
                  onClick={() => openArticle(nextArticle.id)}
                  className={`inline-flex items-center gap-2 text-xs font-medium hover:underline cursor-pointer ${tokens.textSecondary}`}
                >
                  <span className="max-w-[240px] truncate">{stripBackticks(nextArticle.title)}</span>
                  <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                </button>
              )}
            </div>
          </div>
        </article>
      </div>
    );
  }

  // Pagination calculation
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageArticles = showAll
    ? filtered
    : filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const showLeadFeature = safePage === 1 && !showAll && pageArticles.length > 0 && Boolean(pageArticles[0].image);
  const leadArticle = showLeadFeature ? pageArticles[0] : null;
  const gridArticles = showLeadFeature ? pageArticles.slice(1) : pageArticles;

  return (
    <div className="space-y-7 pb-16">
      {/* Header & Live Search */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className={`font-mono text-xs tabular-nums ${tokens.accentText}`}>
            {articles.length} Articles · {progress.readArticleIds.length} read · Beginner to Advanced
          </p>
          <h1
            className={`mt-1.5 text-2xl font-semibold tracking-tight sm:text-3xl ${
              isDarkPage ? 'text-white' : 'text-zinc-950'
            }`}
          >
            Rust Engineering Library
          </h1>
          <p className={`mt-1.5 max-w-2xl text-sm ${isDarkPage ? 'text-zinc-400' : 'text-zinc-600'}`}>
            <InlineCodeText text="Real, deeply written guides spanning Rust’s origins, how `rustc` is built, ownership, traits, concurrency, WebAssembly, and embedded systems." />
          </p>
        </div>

        {/* Live Search Input */}
        <div className="relative w-full sm:w-72">
          <label htmlFor="article-search" className="sr-only">
            Search Rust articles
          </label>
          <Search
            aria-hidden="true"
            className={`pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 ${
              isDarkPage ? 'text-zinc-500' : 'text-zinc-400'
            }`}
          />
          <input
            id="article-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search 52 articles (e.g. Graydon, MIR)..."
            className={`h-10 w-full rounded-xl border pl-10 pr-3.5 text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#E86F38]/50 ${
              isDarkPage
                ? 'border-white/12 bg-[#121215] text-white placeholder:text-zinc-500'
                : 'border-zinc-200 bg-white text-zinc-950 placeholder:text-zinc-400'
            }`}
          />
        </div>
      </div>

      {/* Topic & Level Filters */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-3">
        <div
          role="group"
          aria-label="Filter articles by topic"
          className={`no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-xl p-1 sm:flex-wrap ${tokens.segmentTrack}`}
        >
          {ARTICLE_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setCategory(cat);
                  setPage(1);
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

        <div
          role="group"
          aria-label="Filter articles by difficulty level"
          className={`no-scrollbar inline-flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto self-start rounded-xl p-1 ${tokens.segmentTrack}`}
        >
          {ARTICLE_LEVELS.map((lvl) => {
            const active = level === lvl;
            return (
              <button
                key={lvl}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setLevel(lvl);
                  setPage(1);
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? tokens.segmentActive : tokens.segmentInactive
                }`}
              >
                {lvl === 'All' ? 'All Levels' : lvl}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className={`rounded-2xl border p-12 text-center ${tokens.surface} ${tokens.border}`}>
          <p className={`text-base font-medium ${tokens.textPrimary}`}>
            No articles match “{query}”
          </p>
          <p className={`mt-1 text-sm ${tokens.textMuted}`}>
            Try clearing your search or switching topic or level filters.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setCategory('All');
              setLevel('All');
              setPage(1);
            }}
            className={`mt-4 inline-flex h-10 items-center rounded-xl px-4 text-xs font-semibold cursor-pointer ${tokens.primaryBtn}`}
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Featured Lead Article */}
          {leadArticle && (
            <article
              className={`grid overflow-hidden rounded-2xl border lg:grid-cols-12 items-stretch ${tokens.surface} ${tokens.border}`}
            >
              <div className="aspect-[16/10] lg:aspect-auto lg:col-span-5 bg-[#0D0D10] overflow-hidden">
                {leadArticle.image && !brokenImages[leadArticle.id] && (
                  <img
                    src={leadArticle.image}
                    alt={leadArticle.imageAlt ?? leadArticle.title}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setBrokenImages((prev) => ({ ...prev, [leadArticle.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                )}
              </div>

              <div className="flex flex-col justify-between p-7 sm:p-9 lg:col-span-7">
                <div>
                  <div className={`flex flex-wrap items-center gap-2 text-xs ${tokens.textMuted}`}>
                    <span className={`font-medium ${tokens.accentText}`}>
                      {leadArticle.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadArticle.readTimeMin} min read</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">+{leadArticle.xpReward} XP</span>
                    {progress.readArticleIds.includes(leadArticle.id) && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className={`font-medium ${isLightSurface ? 'text-emerald-700' : 'text-emerald-400'}`}>
                          Read
                        </span>
                      </>
                    )}
                  </div>

                  <h2 className={`mt-3 text-2xl font-semibold tracking-[-0.015em] ${tokens.textPrimary}`}>
                    {stripBackticks(leadArticle.title)}
                  </h2>
                  <p className={`mt-3 text-sm leading-relaxed ${tokens.textSecondary}`}>
                    <InlineCodeText text={leadArticle.subtitle} />
                  </p>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={() => openArticle(leadArticle.id)}
                    className={`inline-flex h-10 items-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${tokens.primaryBtn}`}
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Editorial Articles Grid */}
          {gridArticles.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {gridArticles.map((article) => {
                const isRead = progress.readArticleIds.includes(article.id);
                const hasVisual =
                  (Boolean(article.image) && !brokenImages[article.id]) ||
                  Boolean(article.svgDiagram);

                return (
                  <article
                    key={article.id}
                    className={`flex flex-col overflow-hidden rounded-2xl border transition-colors ${tokens.surface} ${tokens.border}`}
                  >
                    {hasVisual && (
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#0D0D10]">
                        {article.image && !brokenImages[article.id] ? (
                          <img
                            src={article.image}
                            alt={article.imageAlt ?? article.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenImages((prev) => ({ ...prev, [article.id]: true }))
                            }
                            className="h-full w-full object-cover"
                          />
                        ) : article.svgDiagram ? (
                          <ArticleArchitecturalSvg variant={article.svgDiagram} />
                        ) : null}
                      </div>
                    )}

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className={`flex flex-wrap items-center gap-1.5 text-xs ${tokens.textMuted}`}>
                          <span className={`font-medium ${tokens.accentText}`}>
                            {article.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{article.level}</span>
                          <span aria-hidden="true">·</span>
                          <span>{article.readTimeMin}m</span>
                          {isRead && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span
                                className={`font-medium ${
                                  isLightSurface ? 'text-emerald-700' : 'text-emerald-400'
                                }`}
                              >
                                Read
                              </span>
                            </>
                          )}
                        </div>
                        <h3 className={`mt-2.5 text-base font-semibold leading-snug tracking-[-0.01em] ${tokens.textPrimary}`}>
                          {stripBackticks(article.title)}
                        </h3>
                        <p className={`mt-2 text-sm leading-relaxed ${tokens.textSecondary}`}>
                          <InlineCodeText text={article.subtitle} />
                        </p>
                      </div>

                      <div className={`mt-5 flex items-center justify-between border-t pt-4 ${tokens.border}`}>
                        <span className={`font-mono text-xs tabular-nums ${tokens.textMuted}`}>
                          +{article.xpReward} XP
                        </span>
                        <button
                          type="button"
                          onClick={() => openArticle(article.id)}
                          className={`inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${tokens.secondaryBtn}`}
                        >
                          <span>Read Guide</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          {/* Clean Pagination Controls */}
          {filtered.length > PAGE_SIZE && (
            <div className={`flex flex-wrap items-center justify-between gap-4 border-t pt-6 ${tokens.border}`}>
              <span className={`font-mono text-xs tabular-nums ${tokens.textMuted}`}>
                {showAll
                  ? `Showing all ${filtered.length} articles`
                  : `Showing ${(safePage - 1) * PAGE_SIZE + 1}–${Math.min(
                      safePage * PAGE_SIZE,
                      filtered.length
                    )} of ${filtered.length} articles`}
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {!showAll && (
                  <>
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => {
                        setPage((p) => Math.max(1, p - 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`inline-flex h-9 items-center gap-1 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${tokens.secondaryBtn}`}
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>Prev</span>
                    </button>

                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pNum) => (
                      <button
                        key={pNum}
                        type="button"
                        onClick={() => {
                          setPage(pNum);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        aria-current={pNum === safePage ? 'page' : undefined}
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg font-mono text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                          pNum === safePage ? tokens.primaryBtn : tokens.secondaryBtn
                        }`}
                      >
                        {pNum}
                      </button>
                    ))}

                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => {
                        setPage((p) => Math.min(totalPages, p + 1));
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className={`inline-flex h-9 items-center gap-1 rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${tokens.secondaryBtn}`}
                    >
                      <span>Next</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className={`inline-flex h-9 items-center rounded-lg px-3 text-xs font-medium transition-colors cursor-pointer ${tokens.secondaryBtn}`}
                >
                  {showAll ? 'Paginate (12/page)' : `Show all ${filtered.length}`}
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
