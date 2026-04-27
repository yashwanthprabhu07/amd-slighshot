import { useState } from "react";
import BottomNav from "../components/BottomNav";
import HabitItem from "../components/HabitItem";
import { habits as initialHabits, weekDays } from "../data/mockData";

export default function HabitTracker() {
  const [habits, setHabits] = useState(initialHabits);
  const toggle = (id) => setHabits(habits.map((h) => h.id === id ? { ...h, done: !h.done } : h));
  const done = habits.filter((h) => h.done).length;

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24">
      <div className="px-5 pt-6 pb-4 bg-white shadow-sm">
        <h1 className="text-xl font-bold text-[#1F2937]">My Habits 📅</h1>
      </div>

      <div className="px-5 py-4">
        <div className="flex gap-2 overflow-x-auto">
          {weekDays.map((d, i) => (
            <div
              key={d}
              className={`flex flex-col items-center px-3 py-2 rounded-2xl text-xs font-bold min-w-[44px] ${
                i === 3 ? "bg-[#22C55E] text-white" : i < 3 ? "bg-[#F0FDF4] text-[#22C55E]" : "bg-gray-100 text-gray-400"
              }`}
            >
              <span>{d}</span>
            </div>
          ))}
        </div>

        <div className="bg-[#F97316] rounded-2xl p-4 mt-4 text-white">
          <p className="text-xl font-bold">🔥 7 Day Streak!</p>
          <p className="text-sm text-orange-100 mt-1">You're on a roll — best streak this month!</p>
        </div>

        <div className="mt-5">
          <div className="flex justify-between items-center mb-3">
            <p className="font-bold text-[#1F2937]">Today's Habits</p>
            <span className="text-sm text-[#22C55E] font-semibold">{done}/{habits.length} complete</span>
          </div>
          <div className="flex flex-col gap-2">
            {habits.map((h) => (
              <HabitItem key={h.id} {...h} onToggle={() => toggle(h.id)} />
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
