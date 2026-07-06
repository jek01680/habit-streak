import type { Habit } from "../types";
import { computeCurrentStreak, computeLongestStreak } from "../utils/streak";
import { todayKey } from "../utils/date";
import { Heatmap } from "./Heatmap";

interface HabitCardProps {
  habit: Habit;
  onToggleToday: (id: string) => void;
  onDelete: (id: string) => void;
}

export function HabitCard({ habit, onToggleToday, onDelete }: HabitCardProps) {
  const doneToday = habit.completions.includes(todayKey());
  const current = computeCurrentStreak(habit.completions);
  const longest = computeLongestStreak(habit.completions);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-700 dark:bg-slate-800">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-50 text-xl dark:bg-slate-700/60">
            {habit.emoji}
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-semibold text-slate-900 dark:text-slate-100">
              {habit.name}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              🔥 {current}일 연속 · 최장 {longest}일
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            onClick={() => onToggleToday(habit.id)}
            className={
              "flex h-9 w-9 items-center justify-center rounded-full border-2 text-sm font-bold transition active:scale-90 " +
              (doneToday
                ? "border-transparent text-white shadow-sm scale-100"
                : "border-slate-300 text-transparent hover:border-slate-400 dark:border-slate-600")
            }
            style={doneToday ? { backgroundColor: habit.color } : undefined}
            aria-label="오늘 완료 체크"
          >
            ✓
          </button>
          <button
            onClick={() => onDelete(habit.id)}
            className="text-slate-300 hover:text-red-400 dark:text-slate-600"
            aria-label="습관 삭제"
          >
            ✕
          </button>
        </div>
      </div>

      <div className="mt-3">
        <Heatmap completions={habit.completions} color={habit.color} />
      </div>
    </div>
  );
}
