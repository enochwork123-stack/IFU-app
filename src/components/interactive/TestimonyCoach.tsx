import React, { useEffect, useState } from 'react';
import { Icon } from '../Icon';

const TESTIMONY_KEYS = {
  before: 'ifu:witnessing-profile-before',
  process: 'ifu:witnessing-profile-process',
  after: 'ifu:witnessing-profile-after',
} as const;

interface TestimonyDraft {
  before: string;
  process: string;
  after: string;
}

function readDraft(): TestimonyDraft {
  if (typeof window === 'undefined') {
    return { before: '', process: '', after: '' };
  }
  return {
    before: window.localStorage.getItem(TESTIMONY_KEYS.before) ?? '',
    process: window.localStorage.getItem(TESTIMONY_KEYS.process) ?? '',
    after: window.localStorage.getItem(TESTIMONY_KEYS.after) ?? '',
  };
}

function countChars(text: string): number {
  return text.replace(/\s+/g, '').length;
}

function formatSeconds(secs: number): string {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export const WitnessThreeStepCard: React.FC = () => {
  const [step, setStep] = useState(0);
  const items = [
    { title: '1. 信主前', quote: '「從前我是眼瞎的」', tip: '簡述當時的處境、內心掙扎或價值觀，讓聽眾產生共鳴。' },
    { title: '2. 遇見主', quote: '「祂開了我的眼睛」', tip: '用第一人稱分享你如何聽見、理解並決定接受耶穌作救主。' },
    { title: '3. 信主後', quote: '「如今能看見了」', tip: '真誠分享生命的轉變與平安，讓榮耀歸給神。' },
  ] as const;

  const active = items[step]!;

  return (
    <section className="rounded-[2rem] border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-[0_18px_42px_rgba(40,53,28,0.08)]">
      <div className="flex items-center gap-2 text-secondary">
        <Icon name="record_voice_over" className="text-[20px]" />
        <p className="font-body text-[11px] font-extrabold tracking-[0.2em]">
          互動結構卡
        </p>
      </div>
      <h3 className="mt-2 font-headline text-[1.4rem] font-bold text-primary">
        見證三部曲（約翰福音 9:25）
      </h3>
      <div className="mt-4 grid grid-cols-3 gap-2">
        {items.map((item, idx) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={step === idx}
            onClick={() => setStep(idx)}
            className={`rounded-2xl border py-2.5 px-2 text-xs font-extrabold transition cursor-pointer ${
              step === idx
                ? 'border-primary bg-primary text-white shadow-xs'
                : 'border-outline-variant/45 bg-surface-container-low text-primary hover:border-secondary/60'
            }`}
          >
            {item.title}
          </button>
        ))}
      </div>
      <div className="mt-3 rounded-2xl border-l-4 border-l-secondary bg-secondary-fixed/28 p-4">
        <p className="font-headline text-base font-bold text-primary">
          {active.quote}
        </p>
        <p className="mt-1.5 text-sm leading-6 text-primary/90">{active.tip}</p>
      </div>
    </section>
  );
};

export const TestimonyCoach: React.FC = () => {
  const [draft, setDraft] = useState<TestimonyDraft>(readDraft);
  const [rehearsalOpen, setRehearsalOpen] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const refresh = () => setDraft(readDraft());
    window.addEventListener('ifu-local-answer-changed', refresh);
    window.addEventListener('ifu-answers-updated', refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener('ifu-local-answer-changed', refresh);
      window.removeEventListener('ifu-answers-updated', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  useEffect(() => {
    if (!rehearsalOpen) {
      setRunning(false);
      return;
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setRehearsalOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [rehearsalOpen]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setElapsed((s) => s + 1), 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const cBefore = countChars(draft.before);
  const cProcess = countChars(draft.process);
  const cAfter = countChars(draft.after);
  const totalChars = cBefore + cProcess + cAfter;
  const estSeconds = Math.round((totalChars / 120) * 60);
  const barPct = Math.min(100, Math.round((totalChars / 500) * 100));

  const statusBadge =
    totalChars === 0
      ? { text: '尚未開始撰寫', cls: 'bg-surface-container text-on-surface-variant' }
      : totalChars < 300
        ? { text: '可再補充細節', cls: 'bg-amber-100 text-amber-900' }
        : totalChars <= 550
          ? { text: '篇幅剛剛好 ✓', cls: 'bg-green-100 text-green-800' }
          : { text: '略長，可適度精簡', cls: 'bg-amber-100 text-amber-900' };

  const segPct = (val: number) =>
    totalChars > 0 ? `${Math.round((val / totalChars) * 100)}%` : '33.3%';

  return (
    <>
      <section className="rounded-[2rem] border border-secondary/25 bg-surface-container-low p-5 shadow-[0_14px_34px_rgba(40,53,28,0.06)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-secondary">
            <Icon name="analytics" className="text-[20px]" />
            <h3 className="font-headline text-base font-bold text-primary">
              見證字數與演練助手
            </h3>
          </div>
          <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold ${statusBadge.cls}`}>
            {statusBadge.text}
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-surface-container-lowest p-3.5 text-center">
            <p className="text-[10px] font-extrabold tracking-[0.14em] text-secondary">
              總字數（建議 300–500）
            </p>
            <p className="mt-1 font-headline text-2xl font-black text-primary tabular-nums">
              {totalChars} <span className="text-xs font-bold">字</span>
            </p>
          </div>
          <div className="rounded-2xl bg-surface-container-lowest p-3.5 text-center">
            <p className="text-[10px] font-extrabold tracking-[0.14em] text-secondary">
              預估分享時間
            </p>
            <p className="mt-1 font-headline text-2xl font-black text-primary tabular-nums">
              {totalChars > 0 ? formatSeconds(estSeconds) : '0:00'}
            </p>
          </div>
        </div>

        {/* Target bar */}
        <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
          <div
            className={`h-full rounded-full transition-all duration-300 ${
              totalChars >= 300 && totalChars <= 550 ? 'bg-green-600' : 'bg-secondary'
            }`}
            style={{ width: `${barPct}%` }}
          />
        </div>

        {/* 3-Section Balance Bar */}
        {totalChars > 0 && (
          <div className="mt-3 space-y-1.5">
            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-surface-container">
              <div className="bg-primary/60 transition-all" style={{ width: segPct(cBefore) }} />
              <div className="bg-secondary transition-all" style={{ width: segPct(cProcess) }} />
              <div className="bg-primary-container transition-all" style={{ width: segPct(cAfter) }} />
            </div>
            <div className="flex flex-wrap justify-between gap-2 text-[10px] font-bold text-on-surface-variant">
              <span>前：{cBefore} 字</span>
              <span>經過：{cProcess} 字</span>
              <span>後：{cAfter} 字</span>
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={() => {
            setElapsed(0);
            setRehearsalOpen(true);
          }}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-2.5 text-xs font-extrabold text-white transition hover:brightness-110 active:scale-95 cursor-pointer"
        >
          <Icon name="play_circle" className="text-[18px] text-secondary-fixed" />
          開啟演練朗讀模式（含計時碼錶）
        </button>
      </section>

      {rehearsalOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="見證演練朗讀模式"
        >
          <div className="absolute inset-0" onClick={() => setRehearsalOpen(false)} />
          <div className="relative flex max-h-[86dvh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem] bg-surface shadow-2xl">
            <div className="flex items-center justify-between gap-3 border-b border-outline-variant/40 bg-surface-container-lowest px-6 py-4">
              <div>
                <h2 className="font-headline text-lg font-bold text-primary">
                  見證演練朗讀室
                </h2>
                <p className="text-xs text-on-surface-variant">
                  建議控制於 3–5 分鐘內自然真誠地分享
                </p>
              </div>
              <button
                type="button"
                aria-label="關閉演練模式"
                onClick={() => setRehearsalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-surface-container text-primary cursor-pointer"
              >
                <Icon name="close" className="text-[20px]" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-6">
              {[
                { label: '1. 信主前的境況', text: draft.before },
                { label: '2. 信主的經過', text: draft.process },
                { label: '3. 信主後的改變', text: draft.after },
              ].map((sec) => (
                <article key={sec.label} className="rounded-2xl bg-surface-container-lowest p-5 border border-outline-variant/30">
                  <p className="text-[11px] font-extrabold tracking-[0.16em] text-secondary">
                    {sec.label}
                  </p>
                  <p className="mt-2 whitespace-pre-line font-headline text-lg leading-9 text-primary">
                    {sec.text.trim() || '（尚未填寫此段內容）'}
                  </p>
                </article>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant/40 bg-surface-container-lowest px-6 py-3.5">
              <div className="flex items-center gap-2">
                <Icon name="timer" className="text-[20px] text-secondary" />
                <span className="font-headline text-2xl font-black text-primary tabular-nums">
                  {formatSeconds(elapsed)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="inline-flex items-center gap-1 rounded-full bg-secondary px-5 py-2 text-xs font-extrabold text-white cursor-pointer"
                >
                  <Icon name={running ? 'pause' : 'play_arrow'} className="text-[16px]" />
                  {running ? '暫停' : '開始計時'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setElapsed(0);
                  }}
                  className="rounded-full border border-outline-variant/60 px-4 py-2 text-xs font-bold text-primary cursor-pointer"
                >
                  歸零
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
