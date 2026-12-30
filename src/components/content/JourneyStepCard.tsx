import React from 'react';
import type { JourneyStep } from '../../types/content';
import type { AnswerProgress } from '../../utils/chapterProgress';

interface JourneyStepCardProps {
  step: JourneyStep;
  onNavigate: (path: string) => void;
  answerProgress?: AnswerProgress;
}

export const JourneyStepCard: React.FC<JourneyStepCardProps> = ({
  step,
  onNavigate,
  answerProgress,
}) => {
  const isLocked = step.status === 'locked';
  const isActive = step.status === 'active';
  const isCompleted = step.status === 'complete';
  const canNavigate = !isLocked && Boolean(step.route);
  const showAnswerBadge =
    Boolean(answerProgress) &&
    answerProgress!.total > 0 &&
    answerProgress!.answered > 0;

  return (
    <button
      type="button"
      disabled={!canNavigate}
      onClick={() => {
        if (step.route) {
          onNavigate(step.route);
        }
      }}
      className={`relative mb-3.5 flex w-full items-center rounded-2xl border p-4 text-left transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary ${
        isLocked
          ? 'cursor-not-allowed border-transparent bg-surface-container/60 opacity-60 grayscale'
          : isActive
            ? 'scale-[1.01] border-secondary bg-surface-container-lowest shadow-[0_14px_34px_rgba(121,89,0,0.12)] cursor-pointer'
            : isCompleted
              ? 'border-green-200/80 bg-surface-container-lowest shadow-sm hover:border-green-300 hover:shadow-md active:scale-[0.99] cursor-pointer'
              : 'border-outline-variant/35 bg-surface-container-lowest shadow-sm hover:border-secondary/40 hover:shadow-md active:scale-[0.99] cursor-pointer'
      }`}
    >
      <div
        className={`relative mr-4 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
          isCompleted
            ? 'bg-secondary text-white shadow-sm'
            : isActive
              ? 'bg-secondary text-white shadow-[0_6px_16px_rgba(121,89,0,0.28)]'
              : 'bg-surface-container text-primary'
        }`}
      >
        {isCompleted ? (
          <>
            <span className="material-symbols-outlined text-2xl opacity-35">
              {step.icon}
            </span>
            <span className="material-symbols-outlined absolute text-2xl font-extrabold text-white">
              check
            </span>
          </>
        ) : (
          <span className="material-symbols-outlined text-2xl">
            {isLocked ? 'lock' : step.icon}
          </span>
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-secondary">
            Step {step.order}
          </span>
          <div className="flex items-center gap-1.5 shrink-0">
            {showAnswerBadge && (
              <span className="rounded-full bg-secondary-fixed/50 px-2 py-0.5 text-[10px] font-extrabold text-on-secondary-fixed whitespace-nowrap">
                已填 {answerProgress!.answered}/{answerProgress!.total} 題
              </span>
            )}
            {isCompleted && (
              <span className="material-symbols-outlined text-[18px] text-green-600">
                check_circle
              </span>
            )}
          </div>
        </div>
        <h3 className="mt-0.5 font-headline text-lg font-bold leading-tight text-primary break-words">
          {step.title}
        </h3>
        <p className="mt-0.5 truncate text-xs text-on-surface-variant">
          {step.subtitle}
        </p>
      </div>
    </button>
  );
};

export default JourneyStepCard;
