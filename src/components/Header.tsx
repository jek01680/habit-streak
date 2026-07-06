interface HeaderProps {
  onAddClick: () => void;
}

export function Header({ onAddClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-slate-50/80 backdrop-blur dark:border-slate-800/70 dark:bg-slate-900/80">
      <div className="mx-auto flex max-w-2xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-400 to-red-500 text-lg shadow-sm">
            🔥
          </div>
          <div>
            <h1 className="text-base font-bold leading-tight text-slate-900 dark:text-slate-100">
              습관 스트릭
            </h1>
            <p className="text-[11px] leading-tight text-slate-400 dark:text-slate-500">
              Habit Streak
            </p>
          </div>
        </div>
        <button
          onClick={onAddClick}
          className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-90 active:scale-95 dark:bg-white dark:text-slate-900"
        >
          + 습관 추가
        </button>
      </div>
    </header>
  );
}
