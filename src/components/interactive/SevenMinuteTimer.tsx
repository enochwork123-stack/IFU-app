import React, { useEffect, useState } from 'react';
import { Icon } from '../Icon';

interface TimerStage {
  id: string;
  label: string;
  shortLabel: string;
  seconds: number;
  verse: string;
  guidance: string;
}

const STAGES: readonly TimerStage[] = [
  {
    id: 'prepare',
    label: '第一階段：預備心',
    shortLabel: '預備 0:30',
    seconds: 30,
    verse: '詩篇 143:8',
    guidance: '放下雜念，感謝神賜下新的一天，禱告：「主啊，潔淨我的心，用祢的話向我說話。」',
  },
  {
    id: 'read',
    label: '第二階段：安靜讀經',
    shortLabel: '讀經 4:00',
    seconds: 240,
    verse: '詩篇 119:18',
    guidance: '建議從馬可福音或約翰福音開始，順著讀一章或約二十節，留心哪一句話最觸動你。',
  },
  {
    id: 'pray',
    label: '第三階段：ACTS 禱告',
    shortLabel: '禱告 2:30',
    seconds: 150,
    verse: '馬太福音 7:7',
    guidance: '按讚美 (A)、認罪 (C)、謝恩 (T)、祈求 (S) 向神回應你剛才讀到的經文與今天需要。',
  },
];

const ACTS_CHECKS = [
  { id: 'a', label: 'A 讚美 (Adoration)' },
  { id: 'c', label: 'C 認罪 (Confession)' },
  { id: 't', label: 'T 謝恩 (Thanksgiving)' },
  { id: 's', label: 'S 祈求 (Supplication)' },
] as const;

function formatClock(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const SevenMinuteTimer: React.FC = () => {
  const [stageIdx, setStageIdx] = useState(0);
  const [remaining, setRemaining] = useState(STAGES[0]!.seconds);
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [checkedActs, setCheckedActs] = useState<string[]>([]);

  const stage = STAGES[stageIdx]!;
  const pct =
    stage.seconds > 0 ? ((stage.seconds - remaining) / stage.seconds) * 100 : 0;
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - pct / 100);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setRemaining((prev) => {
        if (prev > 1) return prev - 1;
        if (stageIdx < STAGES.length - 1) {
          const next = stageIdx + 1;
          setStageIdx(next);
          return STAGES[next]!.seconds;
        }
        setRunning(false);
        setFinished(true);
        return 0;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, stageIdx]);

  const handleSelectStage = (idx: number) => {
    setRunning(false);
    setFinished(false);
    setStageIdx(idx);
    setRemaining(STAGES[idx]!.seconds);
  };

  const handleReset = () => {
    setRunning(false);
    setFinished(false);
    setStageIdx(0);
    setRemaining(STAGES[0]!.seconds);
    setCheckedActs([]);
  };

  const handleNext = () => {
    if (stageIdx < STAGES.length - 1) {
      handleSelectStage(stageIdx + 1);
    } else {
      setRunning(false);
      setRemaining(0);
      setFinished(true);
    }
  };

  const toggleActs = (id: string) => {
    setCheckedActs((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section className="rounded-[2rem] border border-secondary/25 bg-surface-container-low p-6 shadow-[0_18px_42px_rgba(40,53,28,0.08)]">
      <div className="flex items-center gap-2 text-secondary">
        <Icon name="timer" className="text-[20px]" />
        <p className="font-body text-[11px] font-extrabold tracking-[0.2em]">
          互動工具
        </p>
      </div>
      <h3 className="mt-2 font-headline text-[1.4rem] font-bold text-primary">
        七分鐘晨更計時器
      </h3>
      <p className="mt-1 text-sm leading-6 text-on-surface-variant">
        現在就跟著三個階段，實際體驗一次七分鐘與神獨處。
      </p>

      {/* Stage Selector Pills */}
      <div className="mt-4 flex flex-wrap gap-2">
        {STAGES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={stageIdx === idx && !finished}
            onClick={() => handleSelectStage(idx)}
            className={`rounded-full px-3 py-1.5 text-xs font-extrabold transition cursor-pointer ${
              stageIdx === idx && !finished
                ? 'bg-primary text-white shadow-xs'
                : idx < stageIdx || finished
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-surface-container-lowest text-on-surface-variant border border-outline-variant/45'
            }`}
          >
            {s.shortLabel}
          </button>
        ))}
      </div>

      {/* Ring & Stage Prompt */}
      <div className="mt-5 flex flex-col items-center gap-5 rounded-[1.6rem] bg-surface-container-lowest p-5 sm:flex-row">
        <div className="relative flex h-36 w-36 shrink-0 items-center justify-center">
          <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke="#e4e2de"
              strokeWidth="10"
            />
            <circle
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke={finished ? '#2e7d32' : '#795900'}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={finished ? 0 : strokeDashoffset}
              className="transition-[stroke-dashoffset] duration-300"
            />
          </svg>
          <div className="absolute text-center">
            <p className="font-headline text-3xl font-black text-primary tabular-nums">
              {finished ? '✓' : formatClock(remaining)}
            </p>
            <p className="text-[10px] font-bold text-secondary">
              {finished ? '完成' : `階段 ${stageIdx + 1}/3`}
            </p>
          </div>
        </div>

        <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left">
          {finished ? (
            <>
              <h4 className="font-headline text-xl font-bold text-green-800">
                今日七分鐘晨更完成！
              </h4>
              <p className="text-sm leading-6 text-on-surface-variant">
                「不要忠心於習慣，而忠心於上帝。」明天也留一段安靜的時間與主相會吧。
              </p>
            </>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                <h4 className="font-headline text-lg font-bold text-primary">
                  {stage.label}
                </h4>
                <span className="rounded-full bg-secondary-fixed/60 px-2.5 py-0.5 text-[10px] font-extrabold text-on-secondary-fixed">
                  {stage.verse}
                </span>
              </div>
              <p className="text-sm leading-6 text-on-surface-variant">
                {stage.guidance}
              </p>
              {stage.id === 'pray' && (
                <div className="flex flex-wrap justify-center gap-1.5 pt-1 sm:justify-start">
                  {ACTS_CHECKS.map((item) => {
                    const done = checkedActs.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => toggleActs(item.id)}
                        className={`rounded-full border px-2.5 py-1 text-[11px] font-bold transition cursor-pointer ${
                          done
                            ? 'border-green-300 bg-green-50 text-green-800'
                            : 'border-outline-variant/50 bg-surface-container-low text-on-surface-variant'
                        }`}
                      >
                        {done ? '✓ ' : ''}
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
        {!finished && (
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-6 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:brightness-105 active:scale-95 cursor-pointer"
          >
            <Icon name={running ? 'pause' : 'play_arrow'} className="text-[18px]" />
            {running ? '暫停' : remaining < stage.seconds ? '繼續' : '開始計時'}
          </button>
        )}
        {!finished && (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1 rounded-full border border-outline-variant/60 bg-surface-container-lowest px-4 py-2.5 text-xs font-bold text-primary transition hover:bg-surface-container cursor-pointer"
          >
            {stageIdx < STAGES.length - 1 ? '下一階段' : '標記完成'}
            <Icon name="skip_next" className="text-[16px]" />
          </button>
        )}
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-1 rounded-full border border-outline-variant/50 bg-surface-container-lowest px-4 py-2.5 text-xs font-bold text-on-surface-variant transition hover:text-primary cursor-pointer"
        >
          <Icon name="refresh" className="text-[16px]" />
          重設
        </button>
      </div>
    </section>
  );
};
