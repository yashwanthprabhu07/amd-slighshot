import { useState } from "react";
import BottomNav from "../components/BottomNav";
import MealCard from "../components/MealCard";
import { meals } from "../data/mockData";

const tabs = ["Breakfast", "Lunch", "Dinner", "Snack"];

export default function LogFood() {
  const [activeTab, setActiveTab] = useState("Lunch");
  const [query, setQuery] = useState("");
  const filtered = meals.filter((m) => m.meal === activeTab);

  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24">
      <div className="px-5 pt-6 pb-4 bg-white shadow-sm">
        <h1 className="text-xl font-bold text-[#1F2937]">Log Food</h1>
      </div>

      <div className="px-5 py-4">
        <div className="flex items-center bg-white border border-gray-200 rounded-xl px-4 py-3 gap-2 shadow-sm">
          <span className="text-gray-400">🔍</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search food or describe your meal..."
            className="flex-1 outline-none text-sm text-[#1F2937]"
          />
          <span className="text-gray-400">🎤</span>
        </div>

        <button className="w-full bg-[#22C55E] text-white py-4 rounded-2xl font-bold text-base mt-4 flex items-center justify-center gap-2">
          📷 Scan Food with AI
        </button>

        <div className="flex gap-2 mt-5 overflow-x-auto">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-all ${
                activeTab === t ? "bg-[#22C55E] text-white" : "bg-white border border-gray-200 text-gray-500"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2 mt-4">
          {filtered.length > 0
            ? filtered.map((m) => <MealCard key={m.id} {...m} />)
            : meals.map((m) => <MealCard key={m.id} {...m} />)}
        </div>

        <p className="text-center text-gray-400 text-sm mt-4 underline cursor-pointer">Add manually</p>
      </div>

      <BottomNav />
    </div>
  );
}
