import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from '../Icon';
import { assetPath } from '../../utils/assets';

export interface InfographicEmbedCardProps {
  src: string;
  title: string;
  badge?: string;
  heightClass?: string;
}

export const InfographicEmbedCard: React.FC<InfographicEmbedCardProps> = ({
  src,
  title,
  badge = '3D 互動圖解',
  heightClass = 'h-[540px] sm:h-[580px]',
}) => {
  const [expanded, setExpanded] = useState(false);
  const resolvedSrc = assetPath(src);

  useEffect(() => {
    if (!expanded) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setExpanded(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [expanded]);

  return (
    <>
      <section className="w-full overflow-hidden rounded-[2rem] border border-outline-variant/40 bg-[#121810] shadow-[0_20px_50px_rgba(40,53,28,0.18)]">
        <div className="flex items-center justify-between gap-3 border-b border-amber-200/15 bg-[#182115] px-4 py-2.5 text-[#f6f2e9]">
          <div className="flex min-w-0 items-center gap-2">
            <span className="shrink-0 rounded-full bg-amber-400/20 border border-amber-400/40 px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.1em] text-amber-300">
              {badge}
            </span>
            <h3 className="truncate font-headline text-xs sm:text-sm font-bold text-slate-100">
              {title}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="全螢幕檢視互動圖解"
            className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 text-[11px] font-bold text-slate-100 transition hover:bg-white/20 active:scale-95 cursor-pointer"
          >
            <Icon name="open_in_full" className="text-[14px] text-amber-300" />
            <span className="hidden sm:inline">全螢幕</span>
          </button>
        </div>

        <div className={`relative w-full ${heightClass} bg-[#121810]`}>
          <iframe
            src={resolvedSrc}
            title={title}
            className="h-full w-full border-0"
            loading="lazy"
          />
        </div>
      </section>

      {expanded &&
        createPortal(
          <div
            className="fixed inset-0 z-[200] flex items-center justify-center bg-black/80 p-2 sm:p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={title}
          >
            <div
              className="absolute inset-0"
              onClick={() => setExpanded(false)}
            />
            <div className="relative flex h-[90dvh] w-[96vw] max-w-5xl flex-col overflow-hidden rounded-[1.75rem] border border-amber-200/20 bg-[#121810] shadow-2xl">
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-amber-200/15 bg-[#182115] px-4 py-3 text-[#f6f2e9]">
                <div className="flex min-w-0 items-center gap-2">
                  <span className="shrink-0 rounded-full bg-amber-400/20 border border-amber-400/40 px-2.5 py-0.5 text-[10px] font-extrabold tracking-[0.1em] text-amber-300">
                    {badge}
                  </span>
                  <h2 className="truncate font-headline text-sm sm:text-base font-bold text-white">
                    {title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setExpanded(false)}
                  aria-label="關閉全螢幕檢視"
                  className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20 active:scale-95 cursor-pointer"
                >
                  <Icon name="close" className="text-[16px]" />
                  關閉
                </button>
              </div>
              <iframe
                src={resolvedSrc}
                title={`${title} (全螢幕)`}
                className="h-full w-full flex-1 border-0"
              />
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};
