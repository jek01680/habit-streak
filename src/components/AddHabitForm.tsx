import { useState } from "react";
import { HABIT_COLORS } from "../types";

interface AddHabitFormProps {
  onAdd: (name: string, emoji: string, color: string) => void;
  onClose: () => void;
}

const EMOJI_OPTIONS = ["💧", "🏃", "📚", "🧘", "🍎", "😴", "✍️", "💪", "🎯", "🚭"];

export function AddHabitForm({ onAdd, onClose }: AddHabitFormProps) {
  const [name, setName] = useState("");
  const [emoji, setEmoji] = useState(EMOJI_OPTIONS[0]);
  const [color, setColor] = useState<string>(HABIT_COLORS[0]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) return;
    onAdd(trimmed, emoji, color);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-0 sm:items-center sm:p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-t-2xl bg-white p-5 shadow-xl dark:bg-slate-800 sm:rounded-2xl"
      >
        <h2 className="mb-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
          새 습관 추가
        </h2>

        <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">
          이름
        </label>
        <input
          autoFocus
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="예: 물 2L 마시기"
          className="mb-4 w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 outline-none focus:border-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
        />

        <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">
          아이콘
        </label>
        <div className="mb-4 flex flex-wrap gap-2">
          {EMOJI_OPTIONS.map((e) => (
            <button
              type="button"
              key={e}
              onClick={() => setEmoji(e)}
              className={
                "flex h-9 w-9 items-center justify-center rounded-full text-lg " +
                (emoji === e
                  ? "bg-slate-200 dark:bg-slate-600"
                  : "hover:bg-slate-100 dark:hover:bg-slate-700")
              }
            >
              {e}
            </button>
          ))}
        </div>

        <label className="mb-1 block text-sm text-slate-600 dark:text-slate-300">
          색상
        </label>
        <div className="mb-6 flex flex-wrap gap-2">
          {HABIT_COLORS.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => setColor(c)}
              className="h-7 w-7 rounded-full ring-offset-2 dark:ring-offset-slate-800"
              style={{
                backgroundColor: c,
                boxShadow: color === c ? `0 0 0 2px ${c}` : undefined,
              }}
              aria-label={c}
            />
          ))}
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border border-slate-300 py-2 text-slate-600 dark:border-slate-600 dark:text-slate-300"
          >
            취소
          </button>
          <button
            type="submit"
            className="flex-1 rounded-lg bg-slate-900 py-2 text-white dark:bg-slate-100 dark:text-slate-900"
          >
            추가
          </button>
        </div>
      </form>
    </div>
  );
}
