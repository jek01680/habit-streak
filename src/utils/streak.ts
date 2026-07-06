import { addDays, todayKey } from "./date";

export function computeCurrentStreak(completions: string[]): number {
  if (completions.length === 0) return 0;
  const done = new Set(completions);
  const today = todayKey();
  let cursor = done.has(today) ? today : addDays(today, -1);
  if (!done.has(cursor)) return 0;

  let streak = 0;
  while (done.has(cursor)) {
    streak += 1;
    cursor = addDays(cursor, -1);
  }
  return streak;
}

export function computeLongestStreak(completions: string[]): number {
  if (completions.length === 0) return 0;
  const sorted = [...completions].sort();
  let longest = 1;
  let current = 1;
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === addDays(sorted[i - 1], 1)) {
      current += 1;
    } else if (sorted[i] !== sorted[i - 1]) {
      current = 1;
    }
    longest = Math.max(longest, current);
  }
  return longest;
}
