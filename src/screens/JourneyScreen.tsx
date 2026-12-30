import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { JourneyStepCard } from '../components/content/JourneyStepCard';
import { PageHeader } from '../components/PageHeader';
import { useAppContent } from '../context/ContentContext';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';
import { Icon } from '../components/Icon';
import { AnswerBackupModal } from '../components/AnswerBackupModal';
import {
  getChapterAnswerProgress,
  getTotalLessonAnswerProgress,
  type AnswerProgress,
} from '../utils/chapterProgress';

interface JourneyStage {
  id: string;
  title: string;
  rangeLabel: string;
  minOrder: number;
  maxOrder: number;
}

const JOURNEY_STAGES: readonly JourneyStage[] = [
  {
    id: 'foundations',
    title: '第一階段 · 確據根基',
    rangeLabel: '第 1–5 課',
    minOrder: 1,
    maxOrder: 5,
  },
  {
    id: 'disciplines',
    title: '第二階段 · 屬靈操練',
    rangeLabel: '第 6–9 課',
    minOrder: 6,
    maxOrder: 9,
  },
  {
    id: 'mission',
    title: '第三階段 · 使命與成長',
    rangeLabel: '第 10–12 課',
    minOrder: 10,
    maxOrder: 12,
  },
];

export const JourneyScreen: React.FC = () => {
  const navigate = useNavigate();
  const { discipleshipSteps, customScreenTexts } = useAppContent();
  const { user } = useAuth();
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [isBackupOpen, setIsBackupOpen] = useState(false);
  const [totalAnswers, setTotalAnswers] = useState<AnswerProgress>(() =>
    getTotalLessonAnswerProgress()
  );
  const [answerVersion, setAnswerVersion] = useState(0);

  useEffect(() => {
    const refreshAnswers = () => {
      setTotalAnswers(getTotalLessonAnswerProgress());
      setAnswerVersion((v) => v + 1);
    };

    window.addEventListener('ifu-answers-updated', refreshAnswers);
    window.addEventListener('ifu-local-answer-changed', refreshAnswers);
    window.addEventListener('storage', refreshAnswers);

    return () => {
      window.removeEventListener('ifu-answers-updated', refreshAnswers);
      window.removeEventListener('ifu-local-answer-changed', refreshAnswers);
      window.removeEventListener('storage', refreshAnswers);
    };
  }, []);

  useEffect(() => {
    if (!user) {
      setCompletedSteps([]);
      setLoading(false);
      return;
    }

    const fetchCompletedSteps = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('user_progress')
          .select('reference_id')
          .eq('user_id', user.id)
          .eq('type', 'discipleship_step');

        if (!error && data) {
          setCompletedSteps(data.map((row) => row.reference_id));
        }
      } catch (err) {
        console.error('Error fetching completed steps:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCompletedSteps();
  }, [user]);

  const sortedSteps = [...discipleshipSteps].sort((a, b) => a.order - b.order);
  const stepIds = new Set(sortedSteps.map((s) => s.id));
  const completedCount = new Set(
    completedSteps.filter((id) => stepIds.has(id))
  ).size;
  const totalSteps = sortedSteps.length || 12;
  const completionPct = Math.round((completedCount / totalSteps) * 100);

  // Derive step statuses based on completedSteps array
  const dynamicSteps = sortedSteps.map((step, _index, allSteps) => {
    if (!user) {
      return step;
    }

    const isCompleted = completedSteps.includes(step.id);
    if (isCompleted) {
      return { ...step, status: 'complete' as const };
    }

    const firstUncompleted = allSteps.find(
      (s) => !completedSteps.includes(s.id)
    );
    const isActive = firstUncompleted && firstUncompleted.id === step.id;

    return {
      ...step,
      status: isActive ? ('active' as const) : ('available' as const),
    };
  });

  // Reference answerVersion so per-card counts recompute cleanly on answer updates
  const getStepAnswerProgress = (stepId: string): AnswerProgress => {
    void answerVersion;
    return getChapterAnswerProgress(stepId);
  };

  return (
    <>
      <PageHeader title="初信栽培" backTo="/" />
      <main className="px-6 pb-32 pt-6">
        {/* Overall Progress Summary Card */}
        <section className="mb-8 rounded-[2rem] border border-outline-variant/30 bg-surface-container-lowest p-6 shadow-[0_18px_42px_rgba(40,53,28,0.08)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <h2 className="font-headline text-[1.75rem] font-bold leading-tight text-primary">
                {customScreenTexts['journey:title'] || '門徒之路'}
              </h2>
              <p className="mt-0.5 text-sm font-semibold text-secondary">
                {customScreenTexts['journey:subtitle'] || 'Discipleship Journey'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsBackupOpen(true)}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-outline-variant/70 bg-surface-container-low px-4 py-2 text-xs font-bold text-primary shadow-xs transition hover:border-secondary/50 hover:bg-surface-container active:scale-95 cursor-pointer"
            >
              <Icon name="save" className="text-[16px] text-secondary" />
              <span>作答備份與載入</span>
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-surface-container-low p-4">
              <div className="flex items-center justify-between text-xs font-bold text-on-surface-variant">
                <span>課程完成進度</span>
                <span className="text-primary">
                  {user ? `${completedCount} / ${totalSteps} 課` : '登入可同步'}
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
                <div
                  className="h-full rounded-full bg-secondary transition-all duration-500"
                  style={{ width: `${user ? completionPct : 0}%` }}
                />
              </div>
              {!user && (
                <p className="mt-2 text-[11px] text-on-surface-variant/80">
                  作答會自動保存在本機，登入後可跨裝置加密同步與記錄完成進度。
                </p>
              )}
            </div>

            <div className="rounded-2xl bg-surface-container-low p-4">
              <div className="flex items-center justify-between text-xs font-bold text-on-surface-variant">
                <span>核心題目作答</span>
                <span className="text-primary">
                  {totalAnswers.answered} / {totalAnswers.total} 題
                </span>
              </div>
              <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-surface-container-highest">
                <div
                  className="h-full rounded-full bg-primary-container transition-all duration-500"
                  style={{
                    width: `${
                      totalAnswers.total > 0
                        ? Math.round((totalAnswers.answered / totalAnswers.total) * 100)
                        : 0
                    }%`,
                  }}
                />
              </div>
              <p className="mt-2 text-[11px] text-on-surface-variant/80">
                可於上方「作答備份與載入」隨時匯出 PDF / Word 手冊。
              </p>
            </div>
          </div>
        </section>

        {loading ? (
          <div className="flex justify-center py-12">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-secondary border-t-transparent" />
          </div>
        ) : (
          <div className="space-y-8">
            {JOURNEY_STAGES.map((stage) => {
              const stageSteps = dynamicSteps.filter(
                (step) => step.order >= stage.minOrder && step.order <= stage.maxOrder
              );
              if (stageSteps.length === 0) return null;

              return (
                <section key={stage.id} className="relative">
                  <div className="mb-3.5 flex items-center justify-between px-1">
                    <h3 className="font-headline text-base font-bold text-primary">
                      {stage.title}
                    </h3>
                    <span className="rounded-full bg-surface-container px-2.5 py-0.5 text-[10px] font-extrabold tracking-wider text-on-surface-variant">
                      {stage.rangeLabel}
                    </span>
                  </div>
                  <div className="relative">
                    <div className="absolute bottom-6 left-10 top-6 -z-10 w-0.5 bg-outline-variant/45" />
                    {stageSteps.map((step) => (
                      <JourneyStepCard
                        key={step.id}
                        step={step}
                        onNavigate={(path) => navigate(path)}
                        answerProgress={getStepAnswerProgress(step.id)}
                      />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      <AnswerBackupModal
        isOpen={isBackupOpen}
        onClose={() => setIsBackupOpen(false)}
      />
    </>
  );
};

export default JourneyScreen;
