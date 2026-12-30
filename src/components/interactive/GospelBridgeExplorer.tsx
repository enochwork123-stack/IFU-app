import React, { useState } from 'react';
import { Icon } from '../Icon';

type BridgeAttemptId = 'good-works' | 'morality' | 'religion' | 'cross';

interface BridgeAttempt {
  id: BridgeAttemptId;
  label: string;
  isBridge: boolean;
  reachPct: number;
  summary: string;
  verse: string;
  reference: string;
}

const ATTEMPTS: readonly BridgeAttempt[] = [
  {
    id: 'good-works',
    label: '行善積德',
    isBridge: false,
    reachPct: 42,
    summary: '善行雖美，卻無法抵銷罪債，仍停留在鴻溝的這一邊。',
    verse: '你們得救是本乎恩、也因著信；這並不是出於自己，乃是神所賜的，也不是出於行為，免得有人自誇。',
    reference: '以弗所書 2:8-9',
  },
  {
    id: 'morality',
    label: '道德修養',
    isBridge: false,
    reachPct: 52,
    summary: '人的標準始終不及神的聖潔標準，無法自行彌補裂痕。',
    verse: '因為世人都犯了罪，虧缺了神的榮耀。',
    reference: '羅馬書 3:23',
  },
  {
    id: 'religion',
    label: '宗教儀式',
    isBridge: false,
    reachPct: 36,
    summary: '外在的儀式與傳統能提醒人，卻不能親自把罪人帶到神面前。',
    verse: '除他以外，別無拯救；因為在天下人間，沒有賜下別的名，我們可以靠著得救。',
    reference: '使徒行傳 4:12',
  },
  {
    id: 'cross',
    label: '耶穌的十字架',
    isBridge: true,
    reachPct: 100,
    summary: '惟有耶穌基督的死與復活，成就了完全跨越鴻溝的唯一橋樑。',
    verse: '那聽我話、又信差我來者的，就有永生，不至於定罪，是已經出死入生了。',
    reference: '約翰福音 5:24',
  },
];

export const GospelBridgeExplorer: React.FC = () => {
  const [selectedId, setSelectedId] = useState<BridgeAttemptId>('good-works');
  const active = ATTEMPTS.find((item) => item.id === selectedId) ?? ATTEMPTS[0]!;
  const chasmLeft = 86;
  const chasmRight = 274;
  const plankWidth = Math.round(((chasmRight - chasmLeft) * active.reachPct) / 100);

  return (
    <section className="rounded-[2rem] border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-[0_18px_42px_rgba(40,53,28,0.08)]">
      <div className="flex items-center gap-2 text-secondary">
        <Icon name="explore" className="text-[20px]" />
        <p className="font-body text-[11px] font-extrabold tracking-[0.2em]">
          互動體驗
        </p>
      </div>
      <h3 className="mt-2 font-headline text-[1.4rem] font-bold text-primary">
        哪座橋能跨越鴻溝？
      </h3>
      <p className="mt-1.5 text-sm leading-6 text-on-surface-variant">
        點擊下方不同方法，看看人自己的努力與神預備的救恩有何分別。
      </p>

      {/* SVG Chasm & Bridge */}
      <div className="mt-5 overflow-hidden rounded-[1.5rem] border border-outline-variant/30 bg-surface-container-low p-3">
        <svg
          viewBox="0 0 360 180"
          className="h-auto w-full select-none"
          role="img"
          aria-label={
            active.isBridge
              ? '耶穌的十字架跨越罪的鴻溝連接人與神'
              : `${active.label}無法跨越人與神之間的鴻溝`
          }
        >
          <defs>
            <linearGradient id="ifu-bridge-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fbf9f5" />
              <stop offset="100%" stopColor="#efe9dd" />
            </linearGradient>
            <linearGradient id="ifu-bridge-chasm" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3e4c31" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#1b1c1a" stopOpacity="0.92" />
            </linearGradient>
          </defs>

          <rect x="0" y="0" width="360" height="180" rx="14" fill="url(#ifu-bridge-sky)" />
          <polygon points="86,88 274,88 250,180 110,180" fill="url(#ifu-bridge-chasm)" />

          {/* Left Cliff: Human */}
          <path d="M0,88 L86,88 L110,180 L0,180 Z" fill="#454840" />
          <rect x="0" y="84" width="86" height="6" fill="#75786f" />
          <circle cx="43" cy="58" r="18" fill="#efe9dd" stroke="#454840" strokeWidth="2.5" />
          <text x="43" y="64" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#28351c" className="font-headline">
            人
          </text>
          <text x="43" y="114" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#efeeea">
            罪人
          </text>
          <text x="43" y="128" textAnchor="middle" fontSize="9" fill="#d8e8c4">
            死亡
          </text>

          {/* Right Cliff: God */}
          <path d="M274,88 L360,88 L360,180 L250,180 Z" fill="#28351c" />
          <rect x="274" y="84" width="86" height="6" fill="#795900" />
          <circle
            cx="317"
            cy="58"
            r="18"
            fill={active.isBridge ? '#ffdfa0' : '#f5f3ef'}
            stroke="#795900"
            strokeWidth="2.5"
          />
          <text x="317" y="64" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#795900" className="font-headline">
            神
          </text>
          <text x="317" y="114" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#ffdfa0">
            聖潔
          </text>
          <text x="317" y="128" textAnchor="middle" fontSize="9" fill="#d8e8c4">
            永生
          </text>

          {/* Chasm Label */}
          <text x="180" y="158" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#efeeea" opacity="0.88">
            罪的隔絕 · 賽 59:2
          </text>

          {/* Attempt Visual */}
          {active.isBridge ? (
            <g>
              {/* Soft golden glow */}
              <rect x="86" y="75" width="188" height="24" rx="6" fill="#ffc641" opacity="0.22" />
              {/* Horizontal Beam of Cross */}
              <rect x="84" y="81" width="192" height="12" rx="4" fill="#795900" />
              {/* Vertical Beam of Cross */}
              <rect x="174" y="42" width="12" height="96" rx="4" fill="#795900" />
              {/* Inner highlight */}
              <rect x="86" y="84" width="188" height="4" rx="2" fill="#ffdfa0" opacity="0.85" />
              <rect x="178" y="46" width="4" height="88" rx="2" fill="#ffdfa0" opacity="0.7" />
              {/* Direction badge */}
              <g transform="translate(180, 26)">
                <rect x="-46" y="-11" width="92" height="20" rx="10" fill="#28351c" />
                <text x="0" y="3" textAnchor="middle" fontSize="9.5" fontWeight="bold" fill="#ffdfa0">
                  出死入生 · 唯一橋樑
                </text>
              </g>
            </g>
          ) : (
            <g>
              <rect
                x={chasmLeft}
                y="82"
                width={plankWidth}
                height="10"
                rx="3"
                fill="#75786f"
                className="transition-all duration-300"
              />
              {/* Gap indicator */}
              <line
                x1={chasmLeft + plankWidth + 4}
                y1="87"
                x2={chasmRight - 4}
                y2="87"
                stroke="#ba1a1a"
                strokeWidth="2"
                strokeDasharray="4 4"
              />
              <text
                x={Math.min(chasmLeft + plankWidth + 28, 232)}
                y="70"
                textAnchor="middle"
                fontSize="10"
                fontWeight="bold"
                fill="#ba1a1a"
              >
                無法到達
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Interactive Attempt Buttons */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {ATTEMPTS.map((attempt) => {
          const isSelected = attempt.id === active.id;
          return (
            <button
              key={attempt.id}
              type="button"
              aria-pressed={isSelected}
              onClick={() => setSelectedId(attempt.id)}
              className={`rounded-full px-3 py-2 text-xs font-extrabold transition active:scale-95 cursor-pointer ${
                isSelected
                  ? attempt.isBridge
                    ? 'bg-secondary text-white shadow-sm'
                    : 'bg-primary text-white shadow-sm'
                  : 'border border-outline-variant/60 bg-surface-container-low text-primary hover:border-secondary/50'
              }`}
            >
              {attempt.label}
            </button>
          );
        })}
      </div>

      {/* Feedback Panel */}
      <div
        className={`mt-4 rounded-[1.45rem] border-l-4 p-4 transition-colors ${
          active.isBridge
            ? 'border-l-secondary bg-secondary-fixed/30 text-primary'
            : 'border-l-outline bg-surface-container-low text-on-surface-variant'
        }`}
      >
        <div className="flex items-center gap-2 text-xs font-extrabold">
          <Icon
            name={active.isBridge ? 'check_circle' : 'info'}
            className={`text-[18px] ${active.isBridge ? 'text-secondary' : 'text-outline'}`}
          />
          <span className="text-primary">{active.label}</span>
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] ${
              active.isBridge
                ? 'bg-green-100 text-green-800'
                : 'bg-red-50 text-red-700'
            }`}
          >
            {active.isBridge ? '完全連接' : '無法跨越'}
          </span>
        </div>
        <p className="mt-2 text-sm leading-6 text-primary/90">{active.summary}</p>
        <p className="mt-2 font-headline text-sm leading-6 text-primary">
          「{active.verse}」
          <span className="ml-1.5 font-body text-[11px] font-extrabold text-secondary">
            {active.reference}
          </span>
        </p>
      </div>
    </section>
  );
};
