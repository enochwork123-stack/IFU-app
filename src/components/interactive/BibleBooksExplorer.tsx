import React, { useMemo, useState } from 'react';
import { Icon } from '../Icon';

export interface BibleBookRow {
  abbr: string;
  chinese: string;
  english: string;
  testament: 'OT' | 'NT';
}

interface BibleBooksExplorerProps {
  oldTestament: readonly Omit<BibleBookRow, 'testament'>[];
  newTestament: readonly Omit<BibleBookRow, 'testament'>[];
}

interface QuizQuestion {
  target: BibleBookRow;
  options: BibleBookRow[];
}

function buildQuizQuestion(pool: readonly BibleBookRow[]): QuizQuestion {
  const target = pool[Math.floor(Math.random() * pool.length)]!;
  const distractors: BibleBookRow[] = [];
  while (distractors.length < 3) {
    const candidate = pool[Math.floor(Math.random() * pool.length)]!;
    if (
      candidate.abbr !== target.abbr &&
      !distractors.some((d) => d.abbr === candidate.abbr)
    ) {
      distractors.push(candidate);
    }
  }
  const options = [target, ...distractors].sort(() => Math.random() - 0.5);
  return { target, options };
}

export const BibleBooksExplorer: React.FC<BibleBooksExplorerProps> = ({
  oldTestament,
  newTestament,
}) => {
  const allBooks = useMemo<BibleBookRow[]>(
    () => [
      ...oldTestament.map((b) => ({ ...b, testament: 'OT' as const })),
      ...newTestament.map((b) => ({ ...b, testament: 'NT' as const })),
    ],
    [oldTestament, newTestament]
  );

  const [mode, setMode] = useState<'lookup' | 'quiz'>('lookup');
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'OT' | 'NT'>('all');

  const [question, setQuestion] = useState<QuizQuestion>(() =>
    buildQuizQuestion(allBooks)
  );
  const [pickedAbbr, setPickedAbbr] = useState<string | null>(null);
  const [score, setScore] = useState({ right: 0, total: 0 });

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allBooks.filter((book) => {
      if (filter !== 'all' && book.testament !== filter) return false;
      if (!q) return true;
      return (
        book.abbr.toLowerCase().includes(q) ||
        book.chinese.toLowerCase().includes(q) ||
        book.english.toLowerCase().includes(q)
      );
    });
  }, [allBooks, filter, query]);

  const handlePick = (abbr: string) => {
    if (pickedAbbr !== null) return;
    setPickedAbbr(abbr);
    const isCorrect = abbr === question.target.abbr;
    setScore((prev) => ({
      right: prev.right + (isCorrect ? 1 : 0),
      total: prev.total + 1,
    }));
  };

  const handleNextQuestion = () => {
    setQuestion(buildQuizQuestion(allBooks));
    setPickedAbbr(null);
  };

  return (
    <div className="space-y-4">
      {/* Mode Switch */}
      <div className="flex rounded-full border border-outline-variant/40 bg-surface-container p-1">
        <button
          type="button"
          onClick={() => setMode('lookup')}
          className={`flex-1 rounded-full py-2 text-xs font-extrabold transition cursor-pointer ${
            mode === 'lookup'
              ? 'bg-primary text-white shadow-xs'
              : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          書卷速查 (66)
        </button>
        <button
          type="button"
          onClick={() => setMode('quiz')}
          className={`flex-1 rounded-full py-2 text-xs font-extrabold transition cursor-pointer ${
            mode === 'quiz'
              ? 'bg-secondary text-white shadow-xs'
              : 'text-on-surface-variant hover:text-primary'
          }`}
        >
          縮寫小測驗
        </button>
      </div>

      {mode === 'lookup' ? (
        <div className="space-y-4">
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-outline">
              <Icon name="search" className="text-[19px]" />
            </span>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋縮寫、中文或英文書名..."
              className="w-full rounded-2xl border border-outline-variant bg-surface-container-lowest py-2.5 pl-10 pr-9 text-sm text-primary outline-none transition focus:border-secondary focus:ring-4 focus:ring-secondary/10"
            />
            {query && (
              <button
                type="button"
                aria-label="清除搜尋"
                onClick={() => setQuery('')}
                className="absolute inset-y-0 right-0 flex items-center pr-3 text-outline hover:text-primary cursor-pointer"
              >
                <Icon name="close" className="text-[18px]" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex gap-1.5">
              {([
                ['all', '全部 66'],
                ['OT', '舊約 39'],
                ['NT', '新約 27'],
              ] as const).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition cursor-pointer ${
                    filter === key
                      ? 'bg-primary-container text-white'
                      : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <span className="text-[11px] font-bold text-on-surface-variant">
              顯示 {filteredBooks.length} 卷
            </span>
          </div>

          <div className="overflow-hidden rounded-[1.4rem] bg-surface-container-low shadow-inner shadow-primary/5">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-surface-container text-[11px] font-extrabold tracking-[0.12em] text-secondary">
                    <th className="w-16 px-3.5 py-2.5">縮寫</th>
                    <th className="px-3.5 py-2.5">中文書名</th>
                    <th className="px-3.5 py-2.5">English</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredBooks.length === 0 ? (
                    <tr>
                      <td
                        colSpan={3}
                        className="px-4 py-8 text-center text-sm text-on-surface-variant"
                      >
                        找不到符合的書卷，請嘗試其他關鍵字。
                      </td>
                    </tr>
                  ) : (
                    filteredBooks.map((book, index) => (
                      <tr
                        key={`${book.testament}-${book.abbr}-${book.english}`}
                        className={index % 2 === 0 ? 'bg-white/80' : 'bg-surface/55'}
                      >
                        <td className="border-t border-outline-variant/35 px-3.5 py-2.5 font-headline text-base font-black text-secondary">
                          {book.abbr}
                        </td>
                        <td className="border-t border-outline-variant/35 px-3.5 py-2.5 text-sm font-semibold text-primary">
                          {book.chinese}
                        </td>
                        <td className="border-t border-outline-variant/35 px-3.5 py-2.5 text-xs font-medium text-on-surface-variant">
                          {book.english}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-extrabold">
            <span className="rounded-full bg-surface-container px-3 py-1 text-on-surface-variant">
              {question.target.testament === 'OT' ? '提示：舊約書卷' : '提示：新約書卷'}
            </span>
            <span className="text-secondary">
              答對 {score.right} / {score.total} 題
            </span>
          </div>

          <div className="rounded-[1.6rem] bg-primary p-7 text-center text-white shadow-sm">
            <p className="text-[11px] font-extrabold tracking-[0.2em] text-secondary-fixed">
              這個縮寫代表哪一卷聖經？
            </p>
            <p className="mt-3 font-headline text-5xl font-black tracking-wide">
              {question.target.abbr}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {question.options.map((opt) => {
              const isCorrect = opt.abbr === question.target.abbr;
              const isPicked = opt.abbr === pickedAbbr;
              let btnClass =
                'border-outline-variant/50 bg-surface-container-lowest text-primary hover:border-secondary/60 hover:bg-secondary-fixed/20';

              if (pickedAbbr !== null) {
                if (isCorrect) {
                  btnClass = 'border-green-500 bg-green-50 text-green-900';
                } else if (isPicked) {
                  btnClass = 'border-red-400 bg-red-50 text-red-900';
                } else {
                  btnClass = 'border-outline-variant/30 bg-surface-container-low text-on-surface-variant/60';
                }
              }

              return (
                <button
                  key={opt.abbr}
                  type="button"
                  onClick={() => handlePick(opt.abbr)}
                  className={`rounded-2xl border p-3.5 text-left transition cursor-pointer ${btnClass}`}
                >
                  <span className="block font-headline text-base font-bold">
                    {opt.chinese}
                  </span>
                  <span className="block text-xs opacity-75">{opt.english}</span>
                </button>
              );
            })}
          </div>

          {pickedAbbr !== null && (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-secondary-fixed/30 px-4 py-3 text-sm text-primary">
              <span className="font-bold">
                {pickedAbbr === question.target.abbr
                  ? `答對了！${question.target.abbr} = ${question.target.chinese} (${question.target.english})`
                  : `正確答案是：${question.target.abbr} = ${question.target.chinese} (${question.target.english})`}
              </span>
              <button
                type="button"
                onClick={handleNextQuestion}
                className="inline-flex items-center gap-1 rounded-full bg-secondary px-4 py-1.5 text-xs font-extrabold text-white transition hover:brightness-105 cursor-pointer"
              >
                下一題
                <Icon name="arrow_forward" className="text-[15px]" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
