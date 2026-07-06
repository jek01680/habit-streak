import { addDays, todayKey } from "../utils/date";

interface HeatmapProps {
  completions: string[];
  color: string;
  weeks?: number;
}

export function Heatmap({ completions, color, weeks = 12 }: HeatmapProps) {
  const done = new Set(completions);
  const today = todayKey();
  const totalDays = weeks * 7;

  // Build columns oldest -> newest, each column is a week (7 days, Sun-Sat)
  const days: string[] = [];
  for (let i = totalDays - 1; i >= 0; i--) {
    days.push(addDays(today, -i));
  }

  // pad the front so the grid starts on Sunday
  const firstDow = new Date(days[0]).getDay();
  const padded: (string | null)[] = [
    ...Array(firstDow).fill(null),
    ...days,
  ];

  const columns: (string | null)[][] = [];
  for (let i = 0; i < padded.length; i += 7) {
    columns.push(padded.slice(i, i + 7));
  }

  return (
    <div className="flex gap-[3px] overflow-x-auto py-1">
      {columns.map((col, ci) => (
        <div key={ci} className="flex flex-col gap-[3px]">
          {col.map((day, di) =>
            day ? (
              <div
                key={di}
                title={day}
                className={
                  "h-3 w-3 rounded-sm " +
                  (done.has(day) ? "" : "bg-slate-200 dark:bg-slate-700")
                }
                style={done.has(day) ? { backgroundColor: color } : undefined}
              />
            ) : (
              <div key={di} className="h-3 w-3" />
            ),
          )}
        </div>
      ))}
    </div>
  );
}
