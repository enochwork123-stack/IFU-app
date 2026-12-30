import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Icon } from '../Icon';
import { JourneyPager } from '../JourneyPager';
import { PageHeader } from '../PageHeader';
import { SavedAnswer } from '../SavedAnswer';
import {
  NotionMarkdownArticle,
  parseNotionArticle,
  type ArticleTocItem,
} from './NotionMarkdownArticle';

type ReaderFontSize = 'sm' | 'md' | 'lg';

const FONT_SIZE_PREF_KEY = 'ifu-pref:reader-font-size';

const FONT_SIZE_META: Record<
  ReaderFontSize,
  { label: string; markdownClass: string; proseClass: string }
> = {
  sm: {
    label: '小',
    markdownClass: 'text-[0.95rem] leading-7',
    proseClass: 'ifu-reader-prose-sm',
  },
  md: {
    label: '中',
    markdownClass: 'text-[1.04rem] leading-8',
    proseClass: 'ifu-reader-prose-md',
  },
  lg: {
    label: '大',
    markdownClass: 'text-[1.16rem] leading-9',
    proseClass: 'ifu-reader-prose-lg',
  },
};

function readInitialFontSize(): ReaderFontSize {
  if (typeof window === 'undefined') return 'md';
  const saved = window.localStorage.getItem(FONT_SIZE_PREF_KEY);
  return saved === 'sm' || saved === 'md' || saved === 'lg' ? saved : 'md';
}

function getPromptStorageKey(storagePrefix: string, index: number): string {
  return `${storagePrefix}-${index + 1}`;
}

function readAnsweredFlags(
  storagePrefix: string | undefined,
  count: number
): boolean[] {
  if (!storagePrefix || count === 0 || typeof window === 'undefined') {
    return Array.from({ length: count }, () => false);
  }
  return Array.from({ length: count }, (_, idx) => {
    const rawKey = getPromptStorageKey(storagePrefix, idx);
    const fullKey = rawKey.startsWith('ifu:') ? rawKey : `ifu:${rawKey}`;
    const value = window.localStorage.getItem(fullKey);
    return Boolean(value && value.trim().length > 0);
  });
}

export interface ExtensionStudyReaderProps {
  pageTitle: string;
  backTo: string;
  backLabel: string;
  badge: string;
  title: string;
  subtitle?: string;
  prompts?: readonly string[];
  storagePrefix?: string;
  promptHeading?: string;
  answerPlaceholder?: string;
  /** Raw Notion Markdown content (auto-generates TOC, reading time, and clean cards) */
  markdown?: string;
  /** Explicit TOC items when rendering custom JSX article sections */
  sections?: readonly ArticleTocItem[];
  /** Explicit reading time hint (minutes) when rendering custom JSX article sections */
  estimatedMinutes?: number;
  /** Optional sibling extension link (e.g. Ext A ↔ Ext B) */
  siblingLink?: { to: string; label: string };
  /** Custom JSX article content */
  children?: React.ReactNode;
}

export const ExtensionStudyReader: React.FC<ExtensionStudyReaderProps> = ({
  pageTitle,
  backTo,
  backLabel,
  badge,
  title,
  subtitle,
  prompts = [],
  storagePrefix,
  promptHeading = '閱讀以下文章，並思考：',
  answerPlaceholder = '在這裡輸入你的答案...',
  markdown,
  sections,
  estimatedMinutes,
  siblingLink,
  children,
}) => {
  const [fontSize, setFontSize] = useState<ReaderFontSize>(readInitialFontSize);
  const [scrollPct, setScrollPct] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const [isWidePane, setIsWidePane] = useState(false);
  const [showDesktopPanel, setShowDesktopPanel] = useState(true);
  const [showPreReadPrompts, setShowPreReadPrompts] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerShowAll, setDrawerShowAll] = useState(false);
  const [activePromptIdx, setActivePromptIdx] = useState(0);
  const [answeredFlags, setAnsweredFlags] = useState<boolean[]>(() =>
    readAnsweredFlags(storagePrefix, prompts.length)
  );

  const tocRef = useRef<HTMLDivElement | null>(null);
  const desktopPromptRefs = useRef<Array<HTMLElement | null>>([]);

  const parsedMarkdown = useMemo(
    () => (markdown ? parseNotionArticle(markdown) : null),
    [markdown]
  );

  const tocItems: readonly ArticleTocItem[] =
    sections ?? parsedMarkdown?.toc ?? [];
  const readingMinutes =
    estimatedMinutes ?? parsedMarkdown?.estimatedMinutes ?? 5;
  const hasPrompts = prompts.length > 0 && Boolean(storagePrefix);
  const answeredCount = answeredFlags.filter(Boolean).length;

  // Persist font size under isolated `ifu-pref:*` key (never enters answer backup/sync)
  const handleSelectFontSize = (size: ReaderFontSize) => {
    setFontSize(size);
    try {
      window.localStorage.setItem(FONT_SIZE_PREF_KEY, size);
    } catch {
      // Ignore storage quota errors
    }
  };

  // Track answered prompt flags live
  useEffect(() => {
    const refresh = () => {
      setAnsweredFlags(readAnsweredFlags(storagePrefix, prompts.length));
    };
    refresh();
    window.addEventListener('ifu-answers-updated', refresh);
    window.addEventListener('ifu-local-answer-changed', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('ifu-answers-updated', refresh);
      window.removeEventListener('ifu-local-answer-changed', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [storagePrefix, prompts.length]);

  // Measure `.ifu-route-viewport` width (container-aware so 390px phone frame stays single-column!)
  useEffect(() => {
    const viewport = document.querySelector<HTMLElement>('.ifu-route-viewport');
    if (!viewport) return;

    const updateWidth = () => {
      setIsWidePane(viewport.clientWidth >= 880);
    };
    updateWidth();

    const observer = new ResizeObserver(updateWidth);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  // Track reading progress on `.ifu-route-viewport`
  useEffect(() => {
    const viewport = document.querySelector<HTMLElement>('.ifu-route-viewport');
    if (!viewport) return;

    const updateProgress = () => {
      const maxScroll = viewport.scrollHeight - viewport.clientHeight;
      if (maxScroll <= 0) {
        setScrollPct(100);
      } else {
        const pct = Math.min(
          100,
          Math.max(0, Math.round((viewport.scrollTop / maxScroll) * 100))
        );
        setScrollPct(pct);
      }
    };
    updateProgress();
    viewport.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      viewport.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [markdown, fontSize, showDesktopPanel, isWidePane]);

  // Close TOC popover on outside click or Escape
  useEffect(() => {
    if (!tocOpen) return;
    const handleClick = (event: MouseEvent) => {
      if (tocRef.current && !tocRef.current.contains(event.target as Node)) {
        setTocOpen(false);
      }
    };
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setTocOpen(false);
    };
    window.addEventListener('mousedown', handleClick);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleClick);
      window.removeEventListener('keydown', handleKey);
    };
  }, [tocOpen]);

  // Close mobile Q&A drawer on Escape
  useEffect(() => {
    if (!drawerOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [drawerOpen]);

  const handleJumpToSection = useCallback((id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setTocOpen(false);
  }, []);

  const handleDesktopJumpPrompt = (idx: number) => {
    const el = desktopPromptRefs.current[idx];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const fontMeta = FONT_SIZE_META[fontSize];
  const isSplitActive = hasPrompts && isWidePane && showDesktopPanel;

  return (
    <>
      <PageHeader title={pageTitle} backTo={backTo} />

      {/* Sticky Reading Comfort Toolbar */}
      <div className="ifu-extension-toolbar sticky top-[4.35rem] z-[45] border-b border-outline-variant/25 bg-surface/94 backdrop-blur-md">
        {/* Thin Reading Progress Bar */}
        <div className="h-[3px] w-full bg-surface-container">
          <div
            className="h-full bg-secondary transition-[width] duration-150 ease-out"
            style={{ width: `${scrollPct}%` }}
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6">
          {/* Left: Reading Time & TOC */}
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-surface-container-low px-2.5 py-1 text-[11px] font-bold text-on-surface-variant">
              <Icon name="schedule" className="text-[14px] text-secondary" />
              約 {readingMinutes} 分鐘
            </span>

            {tocItems.length > 0 && (
              <div ref={tocRef} className="relative">
                <button
                  type="button"
                  aria-expanded={tocOpen}
                  onClick={() => setTocOpen((open) => !open)}
                  className="inline-flex items-center gap-1 rounded-full border border-outline-variant/50 bg-surface-container-lowest px-3 py-1 text-[11px] font-bold text-primary transition hover:border-secondary/50 hover:bg-secondary-fixed/25 active:scale-95 cursor-pointer"
                >
                  <Icon name="format_list_bulleted" className="text-[15px] text-secondary" />
                  <span>章節目錄</span>
                  <Icon
                    name="expand_more"
                    className={`text-[15px] text-secondary transition-transform ${
                      tocOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {tocOpen && (
                  <div className="absolute left-0 top-full z-[80] mt-2 max-h-[60vh] w-[min(19rem,calc(100vw-2rem))] overflow-y-auto rounded-2xl border border-outline-variant/40 bg-surface-container-lowest p-2 shadow-[0_18px_46px_rgba(40,53,28,0.18)]">
                    <p className="px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-secondary">
                      跳至章節 ({tocItems.length})
                    </p>
                    <nav aria-label="文章目錄" className="mt-0.5 space-y-0.5">
                      {tocItems.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleJumpToSection(item.id)}
                          className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-primary transition hover:bg-surface-container-low cursor-pointer"
                        >
                          <Icon
                            name="chevron_right"
                            className="shrink-0 text-[15px] text-secondary/70"
                          />
                          <span className="line-clamp-2 leading-snug">
                            {item.title}
                          </span>
                        </button>
                      ))}
                    </nav>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Font Size Toggle & Desktop Q&A Pane Toggle */}
          <div className="flex shrink-0 items-center gap-2">
            <div
              role="group"
              aria-label="字體大小"
              className="inline-flex items-center rounded-full border border-outline-variant/45 bg-surface-container-low p-0.5"
            >
              {(['sm', 'md', 'lg'] as const).map((size) => (
                <button
                  key={size}
                  type="button"
                  aria-pressed={fontSize === size}
                  onClick={() => handleSelectFontSize(size)}
                  className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold transition cursor-pointer ${
                    fontSize === size
                      ? 'bg-primary text-white shadow-xs'
                      : 'text-on-surface-variant hover:text-primary'
                  }`}
                >
                  {FONT_SIZE_META[size].label}
                </button>
              ))}
            </div>

            {hasPrompts && isWidePane && (
              <button
                type="button"
                onClick={() => setShowDesktopPanel((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/50 bg-surface-container-lowest px-3 py-1 text-[11px] font-bold text-primary transition hover:border-secondary/50 hover:bg-secondary-fixed/25 active:scale-95 cursor-pointer"
              >
                <Icon
                  name={showDesktopPanel ? 'right_panel_close' : 'right_panel_open'}
                  className="text-[15px] text-secondary"
                />
                <span>
                  {showDesktopPanel
                    ? '隱藏問題'
                    : `顯示問題 (${answeredCount}/${prompts.length})`}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Wrapper */}
      <main className="px-6 pb-36 pt-6 overflow-x-clip">
        <div
          className={
            isSplitActive
              ? 'grid grid-cols-[minmax(0,1fr)_22.5rem] items-start gap-7'
              : 'w-full'
          }
        >
          {/* ARTICLE COLUMN */}
          <div className="min-w-0 space-y-6">
            {/* Hero Banner */}
            <section className="relative overflow-hidden rounded-[2.35rem] bg-primary p-7 sm:p-8 text-white shadow-[0_28px_72px_rgba(40,53,28,0.22)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,223,160,0.18),_transparent_32%),linear-gradient(135deg,_rgba(255,255,255,0.05),_transparent_55%)]" />
              <div className="relative">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="inline-flex rounded-full bg-secondary-fixed px-4 py-1.5 text-[11px] font-extrabold tracking-[0.2em] text-on-secondary-fixed">
                    {badge}
                  </div>
                  {hasPrompts && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold text-secondary-fixed">
                      <Icon
                        name={
                          answeredCount >= prompts.length
                            ? 'check_circle'
                            : 'edit_note'
                        }
                        className="text-[15px]"
                      />
                      反思 {answeredCount}/{prompts.length} 題
                    </span>
                  )}
                </div>
                <h1 className="font-headline text-[2.05rem] sm:text-[2.35rem] leading-tight break-words">
                  {title}
                </h1>
                {subtitle && (
                  <p className="mt-4 text-sm leading-7 text-on-primary-container break-words">
                    {subtitle}
                  </p>
                )}
              </div>
            </section>

            {/* Mobile / Single-Column Compact Pre-Read Prompts Preview */}
            {hasPrompts && !isWidePane && (
              <section className="rounded-[1.6rem] border border-secondary/20 bg-surface-container-low/85 overflow-hidden">
                <button
                  type="button"
                  aria-expanded={showPreReadPrompts}
                  onClick={() => setShowPreReadPrompts((v) => !v)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-3.5 text-left cursor-pointer"
                >
                  <span className="flex min-w-0 items-center gap-2 text-xs font-extrabold text-primary">
                    <Icon
                      name="psychology_alt"
                      className="shrink-0 text-[18px] text-secondary"
                    />
                    <span className="truncate">
                      閱讀前先看反思問題（{answeredCount}/{prompts.length} 題）
                    </span>
                  </span>
                  <Icon
                    name="expand_more"
                    className={`shrink-0 text-[20px] text-secondary transition-transform ${
                      showPreReadPrompts ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {showPreReadPrompts && (
                  <div className="border-t border-outline-variant/30 px-5 pb-4 pt-3 space-y-2.5">
                    <ol className="space-y-1.5 text-xs leading-6 text-on-surface-variant">
                      {prompts.map((prompt, idx) => (
                        <li key={prompt} className="flex items-start gap-2">
                          <span
                            className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold ${
                              answeredFlags[idx]
                                ? 'bg-green-600 text-white'
                                : 'bg-secondary-fixed text-on-secondary-fixed'
                            }`}
                          >
                            {answeredFlags[idx] ? '✓' : idx + 1}
                          </span>
                          <span className="flex-1 break-words">{prompt}</span>
                        </li>
                      ))}
                    </ol>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePromptIdx(0);
                        setDrawerShowAll(false);
                        setDrawerOpen(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-[11px] font-bold text-white transition hover:brightness-110 active:scale-95 cursor-pointer"
                    >
                      <Icon name="edit_note" className="text-[15px]" />
                      打開浮動作答面板
                    </button>
                  </div>
                )}
              </section>
            )}

            {/* Article Body */}
            <div className={markdown ? undefined : fontMeta.proseClass}>
              {markdown ? (
                <NotionMarkdownArticle
                  markdown={markdown}
                  fontSizeClass={fontMeta.markdownClass}
                />
              ) : (
                children
              )}
            </div>

            {/* Mobile / Collapsed End-of-Article Reflection Card */}
            {hasPrompts && !isSplitActive && (
              <section className="rounded-[2rem] border border-outline-variant/30 bg-surface-container-low p-6 shadow-[0_18px_42px_rgba(40,53,28,0.08)]">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 text-secondary">
                    <Icon name="psychology_alt" className="text-[22px]" />
                    <p className="font-body text-[11px] font-extrabold tracking-[0.2em]">
                      閱讀反思
                    </p>
                  </div>
                  <span className="rounded-full bg-secondary-fixed/60 px-2.5 py-0.5 text-[11px] font-extrabold text-on-secondary-fixed">
                    已作答 {answeredCount}/{prompts.length} 題
                  </span>
                </div>
                <h2 className="mt-3 font-headline text-[1.45rem] leading-tight text-primary">
                  {promptHeading}
                </h2>
                <div className="mt-5 grid gap-4">
                  {prompts.map((prompt, index) => (
                    <article
                      key={prompt}
                      className="rounded-[1.45rem] border border-outline-variant/25 bg-surface-container-lowest p-5"
                    >
                      <p className="text-[1rem] font-semibold leading-7 text-primary break-words">
                        {index + 1}. {prompt}
                      </p>
                      <SavedAnswer
                        storageKey={getPromptStorageKey(storagePrefix!, index)}
                        placeholder={answerPlaceholder}
                        rows={3}
                        variant="compact"
                        className="mt-3"
                      />
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* Navigation Pager */}
            <section className="pt-2">
              <JourneyPager
                previous={{ to: backTo, label: backLabel }}
                next={siblingLink}
              />
            </section>
          </div>

          {/* DESKTOP STICKY SPLIT-PANE Q&A PANEL */}
          {isSplitActive && (
            <aside
              aria-label="反思問題側欄"
              className="sticky top-[8.35rem] flex max-h-[calc(100dvh-13.75rem)] flex-col overflow-hidden rounded-[2rem] border border-outline-variant/35 bg-surface-container-low shadow-[0_18px_42px_rgba(40,53,28,0.08)]"
            >
              <div className="shrink-0 border-b border-outline-variant/30 bg-surface-container-low px-5 pb-3 pt-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-secondary">
                    <Icon name="psychology_alt" className="text-[20px]" />
                    <span className="font-body text-xs font-extrabold tracking-[0.14em]">
                      反思問題
                    </span>
                  </div>
                  <span className="rounded-full bg-secondary-fixed/65 px-2.5 py-0.5 text-[10px] font-extrabold text-on-secondary-fixed">
                    {answeredCount}/{prompts.length} 已作答
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-5 text-on-surface-variant">
                  {promptHeading}
                </p>

                {prompts.length >= 4 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {prompts.map((_p, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleDesktopJumpPrompt(idx)}
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold transition cursor-pointer ${
                          answeredFlags[idx]
                            ? 'bg-green-100 text-green-800 border border-green-300/70'
                            : 'bg-surface-container-lowest text-primary border border-outline-variant/50 hover:border-secondary/60'
                        }`}
                      >
                        Q{idx + 1}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex-1 space-y-3.5 overflow-y-auto p-4">
                {prompts.map((prompt, index) => (
                  <article
                    key={prompt}
                    ref={(el) => {
                      desktopPromptRefs.current[index] = el;
                    }}
                    className="rounded-[1.35rem] border border-outline-variant/25 bg-surface-container-lowest p-4 shadow-xs"
                  >
                    <p className="text-[0.9rem] font-semibold leading-6 text-primary break-words">
                      <span
                        className={`mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-extrabold align-text-bottom ${
                          answeredFlags[index]
                            ? 'bg-green-600 text-white'
                            : 'bg-secondary-fixed text-on-secondary-fixed'
                        }`}
                      >
                        {answeredFlags[index] ? '✓' : index + 1}
                      </span>
                      {prompt}
                    </p>
                    <SavedAnswer
                      storageKey={getPromptStorageKey(storagePrefix!, index)}
                      placeholder={answerPlaceholder}
                      rows={2}
                      variant="compact"
                      className="mt-2.5"
                    />
                  </article>
                ))}
              </div>
            </aside>
          )}
        </div>

        {/* MOBILE / NARROW FLOATING Q&A PILL (preserves exact reading scroll position) */}
        {hasPrompts && !isWidePane && (
          <div className="sticky bottom-4 z-[48] mt-6 flex justify-end pointer-events-none">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/15 bg-primary px-4 py-2.5 text-xs font-extrabold tracking-[0.06em] text-white shadow-[0_14px_34px_rgba(40,53,28,0.3)] transition hover:brightness-110 active:scale-95 cursor-pointer"
            >
              <Icon name="edit_note" className="text-[18px] text-secondary-fixed" />
              <span>反思問題</span>
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[10px] text-secondary-fixed">
                {answeredCount}/{prompts.length}
              </span>
            </button>
          </div>
        )}
      </main>

      {/* MOBILE / NARROW SLIDE-UP Q&A DRAWER */}
      {hasPrompts && drawerOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-black/50 backdrop-blur-xs sm:items-center sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-label="反思問題作答面板"
        >
          <div
            className="absolute inset-0"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative flex max-h-[84dvh] w-full max-w-xl flex-col overflow-hidden rounded-t-[2rem] bg-surface shadow-[0_-12px_48px_rgba(20,25,18,0.28)] sm:rounded-[2rem]">
            {/* Drawer Header */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-outline-variant/35 bg-surface-container-lowest px-5 py-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2 text-secondary">
                  <Icon name="psychology_alt" className="text-[19px]" />
                  <h2 className="font-headline text-base font-bold text-primary">
                    反思問題 ({answeredCount}/{prompts.length})
                  </h2>
                </div>
                <p className="mt-0.5 text-[11px] text-on-surface-variant">
                  關閉面板後會停留在原本的閱讀位置
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerShowAll((v) => !v)}
                  className="rounded-full border border-outline-variant/50 bg-surface-container-low px-3 py-1.5 text-[11px] font-bold text-primary transition hover:bg-surface-container cursor-pointer"
                >
                  {drawerShowAll ? '單題檢視' : '全部展開'}
                </button>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="關閉反思面板"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-container text-primary transition active:scale-95 cursor-pointer"
                >
                  <Icon name="close" className="text-[20px]" />
                </button>
              </div>
            </div>

            {/* Question Tabs */}
            {!drawerShowAll && (
              <div className="flex shrink-0 gap-1.5 overflow-x-auto border-b border-outline-variant/25 bg-surface-container-low/60 px-5 py-2.5 scrollbar-none">
                {prompts.map((_p, idx) => {
                  const active = idx === activePromptIdx;
                  const done = answeredFlags[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePromptIdx(idx)}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full px-3 py-1 text-xs font-extrabold transition cursor-pointer ${
                        active
                          ? 'bg-primary text-white shadow-xs'
                          : done
                            ? 'bg-green-100 text-green-800 border border-green-300/60'
                            : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/45'
                      }`}
                    >
                      {done && (
                        <Icon
                          name="check"
                          className={`text-[13px] ${
                            active ? 'text-secondary-fixed' : 'text-green-700'
                          }`}
                        />
                      )}
                      Q{idx + 1}
                    </button>
                  );
                })}
              </div>
            )}

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {drawerShowAll ? (
                prompts.map((prompt, idx) => (
                  <article
                    key={prompt}
                    className="rounded-[1.4rem] border border-outline-variant/30 bg-surface-container-lowest p-4"
                  >
                    <p className="text-sm font-semibold leading-7 text-primary break-words">
                      {idx + 1}. {prompt}
                    </p>
                    <SavedAnswer
                      storageKey={getPromptStorageKey(storagePrefix!, idx)}
                      placeholder={answerPlaceholder}
                      rows={3}
                      variant="compact"
                      className="mt-2.5"
                    />
                  </article>
                ))
              ) : (
                <article className="rounded-[1.4rem] border border-outline-variant/30 bg-surface-container-lowest p-5">
                  <p className="text-[11px] font-extrabold tracking-[0.18em] text-secondary">
                    問題 {activePromptIdx + 1} / {prompts.length}
                  </p>
                  <p className="mt-2 font-headline text-[1.08rem] font-bold leading-7 text-primary break-words">
                    {prompts[activePromptIdx]}
                  </p>
                  <SavedAnswer
                    key={getPromptStorageKey(storagePrefix!, activePromptIdx)}
                    storageKey={getPromptStorageKey(
                      storagePrefix!,
                      activePromptIdx
                    )}
                    placeholder={answerPlaceholder}
                    rows={4}
                    className="mt-4"
                  />
                </article>
              )}
            </div>

            {/* Drawer Footer (Single-question navigation) */}
            {!drawerShowAll && prompts.length > 1 && (
              <div className="flex shrink-0 items-center justify-between gap-3 border-t border-outline-variant/30 bg-surface-container-lowest px-5 py-3">
                <button
                  type="button"
                  disabled={activePromptIdx === 0}
                  onClick={() =>
                    setActivePromptIdx((idx) => Math.max(0, idx - 1))
                  }
                  className="inline-flex items-center gap-1 rounded-full bg-surface-container-low px-4 py-2 text-xs font-bold text-primary transition hover:bg-surface-container disabled:opacity-40 cursor-pointer"
                >
                  <Icon name="arrow_back" className="text-[16px]" />
                  上一題
                </button>
                {activePromptIdx < prompts.length - 1 ? (
                  <button
                    type="button"
                    onClick={() =>
                      setActivePromptIdx((idx) =>
                        Math.min(prompts.length - 1, idx + 1)
                      )
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-secondary px-4 py-2 text-xs font-bold text-white transition hover:brightness-105 cursor-pointer"
                  >
                    下一題
                    <Icon name="arrow_forward" className="text-[16px]" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setDrawerOpen(false)}
                    className="inline-flex items-center gap-1 rounded-full bg-primary px-4 py-2 text-xs font-bold text-white transition hover:brightness-110 cursor-pointer"
                  >
                    回到文章
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ExtensionStudyReader;
