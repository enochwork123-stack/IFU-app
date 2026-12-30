import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { syncAnswerToSupabaseDebounced, isCloudSyncEnabled } from '../utils/answerSync';
import { Icon } from './Icon';

export interface SavedAnswerProps {
  storageKey: string;
  placeholder?: string;
  rows?: number;
  className?: string;
  textareaClassName?: string;
  hideStatus?: boolean;
  autoResize?: boolean;
  variant?: 'default' | 'compact';
  inputMode?: 'textarea' | 'text';
  label?: string;
}

export const SavedAnswer: React.FC<SavedAnswerProps> = ({
  storageKey,
  placeholder = '在這裡輸入你的答案...',
  rows = 4,
  className = '',
  textareaClassName = '',
  hideStatus = false,
  autoResize = true,
  variant = 'default',
  inputMode = 'textarea',
  label,
}) => {
  const { user } = useAuth();
  const [answer, setAnswer] = useState('');
  const [syncStatus, setSyncStatus] = useState<
    'idle' | 'syncing' | 'synced' | 'local' | 'error'
  >('idle');
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const storageName = storageKey.startsWith('ifu:') ? storageKey : `ifu:${storageKey}`;

  useEffect(() => {
    // Initial read from localStorage
    setAnswer(window.localStorage.getItem(storageName) ?? '');

    // Listen for custom ifu-answers-updated events triggered by Load / Import / Cloud Pull
    const handleAnswersUpdated = () => {
      setAnswer(window.localStorage.getItem(storageName) ?? '');
    };

    // Listen for sibling SavedAnswer updates in the same tab (e.g. drawer ↔ bottom card)
    const handleLocalAnswerChanged = (e: Event) => {
      const detail = (e as CustomEvent<{ key?: string }>).detail;
      if (!detail?.key || detail.key === storageName) {
        const latest = window.localStorage.getItem(storageName) ?? '';
        setAnswer((current) => (current === latest ? current : latest));
      }
    };

    // Listen for cross-tab storage events
    const handleStorage = (e: StorageEvent) => {
      if (!e.key || e.key === storageName) {
        setAnswer(window.localStorage.getItem(storageName) ?? '');
      }
    };

    // Listen for cloud sync status events
    const handleCloudSyncStatus = (
      e: CustomEvent<{ status: string; key: string; error?: string }>
    ) => {
      if (e.detail?.key === storageName) {
        if (e.detail.status === 'syncing') {
          setSyncStatus('syncing');
        } else if (e.detail.status === 'synced') {
          setSyncStatus('synced');
          window.setTimeout(() => setSyncStatus('idle'), 3000);
        } else if (e.detail.status === 'error') {
          setSyncStatus('error');
        } else {
          setSyncStatus('local');
        }
      }
    };

    window.addEventListener('ifu-answers-updated', handleAnswersUpdated);
    window.addEventListener('ifu-local-answer-changed', handleLocalAnswerChanged);
    window.addEventListener('storage', handleStorage);
    window.addEventListener(
      'ifu-cloud-sync-status',
      handleCloudSyncStatus as EventListener
    );

    return () => {
      window.removeEventListener('ifu-answers-updated', handleAnswersUpdated);
      window.removeEventListener(
        'ifu-local-answer-changed',
        handleLocalAnswerChanged
      );
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(
        'ifu-cloud-sync-status',
        handleCloudSyncStatus as EventListener
      );
    };
  }, [storageName]);

  useEffect(() => {
    if (!autoResize || inputMode !== 'textarea') return;
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${textarea.scrollHeight}px`;
    }
  }, [answer, autoResize, inputMode]);

  const handleChange = (
    event: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>
  ) => {
    const nextAnswer = event.target.value;
    setAnswer(nextAnswer);
    window.localStorage.setItem(storageName, nextAnswer);
    window.dispatchEvent(
      new CustomEvent('ifu-local-answer-changed', {
        detail: { key: storageName },
      })
    );

    // If user is authenticated and cloud sync is enabled, trigger debounced encrypted sync
    if (user?.id && isCloudSyncEnabled()) {
      setSyncStatus('syncing');
      syncAnswerToSupabaseDebounced(user.id, storageName, nextAnswer);
    } else {
      setSyncStatus('local');
    }
  };

  const defaultMargin = variant === 'compact' ? 'mt-2' : 'mt-5';
  const containerClass = className.includes('mt-')
    ? className
    : `${defaultMargin} ${className}`.trim();

  const resolvedTextareaClass =
    textareaClassName ||
    (variant === 'compact'
      ? `w-full ${autoResize ? 'resize-none overflow-y-hidden' : 'resize-y'} rounded-xl border border-outline-variant/60 bg-surface-container-lowest p-3 text-base leading-6 text-on-surface outline-none transition focus:border-secondary focus:bg-white focus:ring-4 focus:ring-secondary/10`
      : `min-h-28 w-full ${autoResize ? 'resize-none overflow-y-hidden' : 'resize-y'} rounded-[1.25rem] border border-outline-variant bg-surface-container-low/55 p-4 text-base leading-7 text-on-surface outline-none transition focus:border-secondary focus:bg-white focus:ring-4 focus:ring-secondary/10`);

  const resolvedInputClass =
    textareaClassName ||
    'w-full rounded-xl border border-outline-variant bg-surface-container-low/55 p-3 text-base text-on-surface outline-none transition focus:border-secondary focus:bg-white focus:ring-4 focus:ring-secondary/10';

  return (
    <label className={`block ${containerClass}`}>
      {label ? (
        <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-secondary">
          {label}
        </span>
      ) : (
        <span className="sr-only">你的答案</span>
      )}
      {inputMode === 'text' ? (
        <input
          type="text"
          value={answer}
          onChange={handleChange}
          className={resolvedInputClass}
          placeholder={placeholder}
        />
      ) : (
        <textarea
          ref={textareaRef}
          value={answer}
          onChange={handleChange}
          rows={variant === 'compact' ? Math.min(rows, 2) : rows}
          className={resolvedTextareaClass}
          placeholder={placeholder}
        />
      )}
      {!hideStatus && (
        <div
          className={`flex items-center justify-end gap-1.5 font-bold tracking-[0.1em] text-on-surface-variant/60 ${
            variant === 'compact' ? 'mt-1 text-[10px]' : 'mt-2 text-[11px]'
          }`}
        >
          {syncStatus === 'syncing' ? (
            <span className="inline-flex animate-pulse items-center gap-1 text-secondary">
              <Icon name="sync" className="animate-spin text-[13px]" />
              端對端加密同步中...
            </span>
          ) : syncStatus === 'synced' ? (
            <span className="inline-flex items-center gap-1 text-green-700">
              <Icon name="lock" className="text-[13px]" />
              已加密儲存於雲端
            </span>
          ) : syncStatus === 'error' ? (
            <span className="inline-flex items-center gap-1 text-amber-700">
              <Icon name="warning" className="text-[13px]" />
              已儲存於本機 (雲端連線失敗)
            </span>
          ) : user && isCloudSyncEnabled() ? (
            <span className="inline-flex items-center gap-1">
              <Icon name="lock" className="text-[12px] text-secondary/70" />
              已自動儲存 (E2EE)
            </span>
          ) : (
            <span>已儲存於本機</span>
          )}
        </div>
      )}
    </label>
  );
};

export default SavedAnswer;
