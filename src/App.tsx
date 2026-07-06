import { useState } from "react";
import { useHabits } from "./hooks/useHabits";
import { HabitCard } from "./components/HabitCard";
import { AddHabitForm } from "./components/AddHabitForm";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { StatsBar } from "./components/StatsBar";

function App() {
  const { habits, addHabit, deleteHabit, toggleToday } = useHabits();
  const [showAdd, setShowAdd] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50/40 via-slate-50 to-slate-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-900">
      <Header onAddClick={() => setShowAdd(true)} />

      <div className="mx-auto max-w-2xl px-4 py-6 sm:py-8">
        {habits.length === 0 ? (
          <Hero onStartClick={() => setShowAdd(true)} />
        ) : (
          <>
            <StatsBar habits={habits} />
            <div className="flex flex-col gap-3">
              {habits.map((habit) => (
                <HabitCard
                  key={habit.id}
                  habit={habit}
                  onToggleToday={toggleToday}
                  onDelete={deleteHabit}
                />
              ))}
            </div>
          </>
        )}

        <footer className="mt-10 pb-4 text-center text-xs text-slate-400 dark:text-slate-600">
          매일 조금씩, 습관 스트릭과 함께 🔥
        </footer>
      </div>

      {showAdd && (
        <AddHabitForm onAdd={addHabit} onClose={() => setShowAdd(false)} />
      )}
    </div>
  );
}

export default App;
