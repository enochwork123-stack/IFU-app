import { useEffect, useState } from 'react';

/**
 * Exact live `ifu:*` localStorage answer keys rendered on each of the 12 core
 * discipleship lesson screens. Read-only lookup used strictly for displaying
 * progress counts — never renames, deletes, or writes any user answers.
 */
export const CHAPTER_ANSWER_KEYS: Record<string, readonly string[]> = {
  'salvation-assurance': [
    'ifu:salvation-assurance:john-1-12',
    'ifu:assurance-q2-sin',
    'ifu:assurance-q2-relationship',
  ],
  'quiet-time': [
    'ifu:quiet-time:q1-jam4-8',
    'ifu:quiet-time:q1-isa40-31',
    'ifu:quiet-time:q1-john15-5',
    'ifu:quiet-time:q2a',
    'ifu:quiet-time:q2b',
    'ifu:quiet-time:q3-time-place',
    'ifu:quiet-time:q3-method-context',
  ],
  'prayer-assurance': [
    'ifu:prayer-assurance-q1',
    'ifu:prayer-assurance-q2',
    'ifu:prayer-assurance-q3',
    'ifu:prayer-assurance-q4-john15',
    'ifu:prayer-assurance-q4-1john5',
    'ifu:prayer-assurance-acts-adoration',
    'ifu:prayer-assurance-acts-confession',
    'ifu:prayer-assurance-acts-thanksgiving',
    'ifu:prayer-assurance-acts-supplication',
  ],
  'forgiveness-assurance': [
    'ifu:forgiveness-assurance-q1',
    'ifu:forgiveness-assurance-q2',
    'ifu:forgiveness-assurance-q3',
    'ifu:forgiveness-assurance-q4-Psalm 38:18',
    'ifu:forgiveness-assurance-q4-Prov 28:13',
    'ifu:forgiveness-assurance-q4-Eph 4:32',
    'ifu:forgiveness-assurance-q5',
  ],
  'victory-assurance': [
    'ifu:victory-assurance-q1',
    'ifu:victory-assurance-q2-Isa 59:1-2',
    'ifu:victory-assurance-q2-2Cor 5:10',
    'ifu:victory-assurance-q3',
    'ifu:victory-assurance-q4a',
    'ifu:victory-assurance-q4b',
    'ifu:victory-assurance-q5',
  ],
  'bible-authority': [
    'ifu:bible-authority-q1',
    'ifu:bible-authority-q2',
    'ifu:bible-authority-q3',
  ],
  'bible-intake': [
    'ifu:bible-intake-q1',
    'ifu:bible-intake-q2',
    'ifu:bible-intake-q3',
  ],
  'effective-prayer': [
    'ifu:effective-prayer-q1',
    'ifu:effective-prayer-q2',
    'ifu:effective-prayer-q3',
    'ifu:effective-prayer-q4',
    'ifu:effective-prayer-q5',
  ],
  fellowship: [
    'ifu:fellowship-q1',
    'ifu:fellowship-q2',
    'ifu:fellowship-q3',
    'ifu:fellowship-q4',
  ],
  witnessing: [
    'ifu:witnessing-q1-a',
    'ifu:witnessing-q1-b',
    'ifu:witnessing-q1-c',
    'ifu:witnessing-q1-d',
    'ifu:witnessing-q2',
    'ifu:witnessing-q3',
    'ifu:witnessing-q4',
  ],
  'life-goal': [
    'ifu:life-goal-q1',
    'ifu:life-goal-q2',
    'ifu:life-goal-q3',
    'ifu:life-goal-q4',
    'ifu:life-goal-q5',
  ],
  'spiritual-growth': [
    'ifu:spiritual-growth-q1-good',
    'ifu:spiritual-growth-q1-bad',
    'ifu:spiritual-growth-q2',
    'ifu:spiritual-growth-q3-word',
    'ifu:spiritual-growth-q3-prayer',
    'ifu:spiritual-growth-q3-fellowship',
    'ifu:spiritual-growth-q3-witness',
    'ifu:spiritual-growth-q4',
    'ifu:spiritual-growth-q5',
  ],
};

export interface AnswerProgress {
  answered: number;
  total: number;
}

export function getChapterAnswerProgress(stepId: string): AnswerProgress {
  const keys = CHAPTER_ANSWER_KEYS[stepId];
  if (!keys || keys.length === 0) {
    return { answered: 0, total: 0 };
  }
  if (typeof window === 'undefined') {
    return { answered: 0, total: keys.length };
  }

  let answered = 0;
  for (const key of keys) {
    const val = window.localStorage.getItem(key);
    if (val && val.trim().length > 0) {
      answered += 1;
    }
  }
  return { answered, total: keys.length };
}

export function getTotalLessonAnswerProgress(): AnswerProgress {
  let answered = 0;
  let total = 0;

  for (const stepId of Object.keys(CHAPTER_ANSWER_KEYS)) {
    const progress = getChapterAnswerProgress(stepId);
    answered += progress.answered;
    total += progress.total;
  }

  return { answered, total };
}

export function useChapterAnswerProgress(stepId: string): AnswerProgress {
  const [progress, setProgress] = useState<AnswerProgress>(() =>
    getChapterAnswerProgress(stepId)
  );

  useEffect(() => {
    setProgress(getChapterAnswerProgress(stepId));

    const refresh = () => setProgress(getChapterAnswerProgress(stepId));

    window.addEventListener('ifu-answers-updated', refresh);
    window.addEventListener('ifu-local-answer-changed', refresh);
    window.addEventListener('storage', refresh);

    return () => {
      window.removeEventListener('ifu-answers-updated', refresh);
      window.removeEventListener('ifu-local-answer-changed', refresh);
      window.removeEventListener('storage', refresh);
    };
  }, [stepId]);

  return progress;
}
