import type { Habit } from "../types";
import { todayKey } from "../utils/date";
import { computeCurrentStreak } from "../utils/streak";

interface StatsBarProps {
  habits: Habit[];
}

export function StatsBar({ habits }: StatsBarProps) {
  const today = todayKey();
  const doneToday = habits.filter((h) => h.completions.includes(today)).length;
  const total = habits.length;
  const progress = total === 0 ? 0 : Math.round((doneToday / total) * 100);
  const bestStreak = habits.reduce(
    (max, h) => Math.max(max, computeCurrentStreak(h.completions)),
    0,
  );

  return (
    <div className="mb-4 flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-800/60">
      <div className="flex-1">
        <div className="mb-1.5 flex items-baseline justify-between">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            오늘의 진행률
          </span>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
            {doneToday}/{total}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-700">
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange-400 to-red-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-1.5 border-l border-slate-200 pl-4 text-sm font-semibold text-slate-700 dark:border-slate-700 dark:text-slate-200">
        🔥 {bestStreak}일
      </div>
    </div>
  );
}
