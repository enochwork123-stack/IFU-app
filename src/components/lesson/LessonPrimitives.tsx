import React, { useId, useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../Icon';
import { useChapterAnswerProgress } from '../../utils/chapterProgress';

export interface LessonScripture {
  book?: string;
  reference: string;
  chinese: string;
  english?: string;
}

export interface LessonHeroBannerProps {
  badge: string;
  title: string;
  subtitle?: string;
  description: string;
  stepId?: string;
}

export const LessonHeroBanner: React.FC<LessonHeroBannerProps> = ({
  badge,
  title,
  subtitle,
  description,
  stepId,
}) => {
  const progress = useChapterAnswerProgress(stepId ?? '');
  const showProgress = Boolean(stepId) && progress.total > 0;

  return (
    <section className="relative overflow-hidden rounded-[2.35rem] bg-primary p-7 sm:p-8 text-white shadow-[0_28px_72px_rgba(40,53,28,0.22)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(255,223,160,0.18),_transparent_32%),linear-gradient(135deg,_rgba(255,255,255,0.05),_transparent_55%)]" />
      <div className="relative">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-2.5">
          <div className="inline-flex rounded-full bg-secondary-fixed px-4 py-1.5 text-[11px] font-extrabold tracking-[0.2em] text-on-secondary-fixed">
            {badge}
          </div>
          {showProgress && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-secondary-fixed backdrop-blur-xs">
              <Icon
                name={progress.answered >= progress.total ? 'check_circle' : 'edit_note'}
                className="text-[15px]"
              />
              已作答 {progress.answered}/{progress.total} 題
            </span>
          )}
        </div>
        <h2 className="font-headline text-[2.2rem] sm:text-[2.4rem] leading-tight break-words">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-2 font-body font-medium text-secondary-fixed">
            {subtitle}
          </p>
        )}
        <p className="mt-5 text-[1.05rem] sm:text-[1.08rem] leading-8 text-on-primary-container break-words">
          {description}
        </p>
      </div>
    </section>
  );
};

export interface KeyVerseCardProps {
  label?: string;
  icon?: string;
  reference: string;
  chinese: string;
  english?: string;
}

export const KeyVerseCard: React.FC<KeyVerseCardProps> = ({
  label = '本課金句',
  icon = 'auto_stories',
  reference,
  chinese,
  english,
}) => {
  return (
    <section className="rounded-[2rem] border border-secondary/20 border-l-4 border-l-secondary bg-secondary-fixed/28 p-6 shadow-[0_14px_34px_rgba(40,53,28,0.06)]">
      <div className="flex items-center gap-2.5 text-secondary">
        <Icon name={icon} className="text-[20px]" />
        <p className="font-body text-[11px] font-extrabold tracking-[0.2em]">
          {label}
        </p>
      </div>
      <p className="mt-4 font-headline text-[1.12rem] leading-9 text-primary break-words">
        {chinese}
      </p>
      {english && (
        <p className="mt-3 text-sm leading-7 text-on-surface-variant break-words">
          {english}
        </p>
      )}
      <p className="mt-4 font-body text-[11px] font-extrabold tracking-[0.22em] text-secondary">
        {reference}
      </p>
    </section>
  );
};

export interface ScriptureToggleProps {
  scripture?: LessonScripture | null;
}

export const ScriptureToggle: React.FC<ScriptureToggleProps> = ({ scripture }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const panelId = useId();

  if (!scripture) return null;

  const handleCopy = async () => {
    const label = scripture.book
      ? `${scripture.book} ${scripture.reference}`
      : scripture.reference;
    const text = [label, scripture.chinese, scripture.english]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <div className="w-full overflow-hidden rounded-[1.45rem] border border-outline-variant/60 bg-surface-container-lowest">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((current) => !current)}
        className="flex w-full items-center justify-between gap-4 p-4 text-left text-primary transition hover:bg-surface-container-low/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-secondary cursor-pointer"
      >
        <span className="min-w-0">
          {scripture.book && (
            <span className="block font-body text-[11px] font-extrabold tracking-[0.2em] text-secondary">
              {scripture.book}
            </span>
          )}
          <span className="mt-1 block font-headline text-[1.12rem] font-bold leading-tight break-words">
            {scripture.reference}
          </span>
        </span>
        <Icon
          name="expand_more"
          className={`shrink-0 text-[24px] text-secondary transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      {isOpen && (
        <div
          id={panelId}
          className="border-t border-outline-variant/50 px-4 pb-4 pt-4"
        >
          <p className="font-headline text-[1.05rem] leading-8 text-primary break-words">
            {scripture.chinese}
          </p>
          {scripture.english && (
            <p className="mt-3 text-sm leading-7 text-on-surface-variant break-words">
              {scripture.english}
            </p>
          )}
          <div className="mt-3 flex justify-end">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-full bg-surface-container-low px-3 py-1 text-[11px] font-bold text-on-surface-variant transition hover:bg-surface-container hover:text-primary active:scale-95 cursor-pointer"
            >
              <Icon
                name={copied ? 'check' : 'content_copy'}
                className="text-[14px] text-secondary"
              />
              {copied ? '已複製經文' : '複製經文'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export interface QuestionCardProps {
  number: string | number;
  title: React.ReactNode;
  children: React.ReactNode;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  number,
  title,
  children,
}) => {
  return (
    <article className="w-full rounded-[2rem] border border-outline-variant/30 bg-surface-container-lowest p-6 md:p-7 shadow-[0_18px_42px_rgba(40,53,28,0.08)]">
      <div className="flex items-center gap-3 text-secondary">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-secondary-fixed font-body text-sm font-extrabold text-on-secondary-fixed">
          {number}
        </span>
        <p className="font-body text-[11px] font-extrabold tracking-[0.2em]">
          問題 {number}
        </p>
      </div>
      <h3 className="mt-4 font-headline text-[1.4rem] font-bold leading-snug text-primary break-words">
        {title}
      </h3>
      <div className="mt-5 space-y-4">{children}</div>
    </article>
  );
};

export interface ExtensionCardProps {
  badge?: string;
  title: string;
  description?: string;
  to: string;
}

export const ExtensionCard: React.FC<ExtensionCardProps> = ({
  badge = '延伸學習',
  title,
  description,
  to,
}) => {
  return (
    <section className="rounded-[2rem] border border-outline-variant/25 bg-surface-container-low p-6 shadow-[0_14px_34px_rgba(40,53,28,0.06)]">
      <div className="flex items-center gap-2.5 text-secondary">
        <Icon name="extension" className="text-[20px]" />
        <p className="font-body text-[11px] font-extrabold tracking-[0.2em]">
          {badge}
        </p>
      </div>
      <h3 className="mt-3.5 font-headline text-[1.45rem] font-bold leading-tight text-primary break-words">
        {title}
      </h3>
      {description && (
        <p className="mt-2 text-sm leading-6 text-on-surface-variant break-words">
          {description}
        </p>
      )}
      <Link
        to={to}
        className="mt-5 inline-flex items-center gap-2.5 rounded-full bg-secondary px-6 py-3 text-sm font-extrabold tracking-[0.12em] text-white shadow-[0_14px_34px_rgba(121,89,0,0.22)] transition-all hover:brightness-105 active:scale-95"
      >
        開始延伸學習
        <Icon name="arrow_forward" className="text-[18px]" />
      </Link>
    </section>
  );
};
