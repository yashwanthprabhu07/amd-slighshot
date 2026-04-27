import { useState } from "react";
import BottomNav from "../components/BottomNav";
import CalorieRing from "../components/CalorieRing";
import MealCard from "../components/MealCard";
import { meals, macros, calorieData, waterData } from "../data/mockData";

export default function Dashboard() {
  const [water] = useState(waterData.current);
  return (
    <div className="min-h-screen bg-[#F9FAFB] pb-24">
      <div className="px-5 pt-6 pb-4 bg-white shadow-sm flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">Good morning,</p>
          <h1 className="text-xl font-bold text-[#1F2937]">Raj 👋</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-[#22C55E] flex items-center justify-center text-white font-bold">R</div>
      </div>

      <div className="px-5 py-4">
        <div className="bg-white rounded-2xl shadow-sm p-5 flex flex-col items-center">
          <CalorieRing current={calorieData.current} goal={calorieData.goal} />
          <div className="flex gap-3 mt-4">
            {macros.map((m) => (
              <div key={m.label} className="flex items-center gap-1.5 bg-gray-50 rounded-full px-3 py-1.5">
                <div className={`w-2.5 h-2.5 rounded-full ${m.color}`}></div>
                <span className="text-xs font-semibold text-[#1F2937]">{m.label} {m.value}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-4 mt-4">
          <p className="font-bold text-[#1F2937] mb-3">💧 Water Intake</p>
          <div className="flex gap-2">
            {Array.from({ length: waterData.goal }).map((_, i) => (
              <span key={i} className={`text-xl ${i < water ? "opacity-100" : "opacity-25"}`}>💧</span>
            ))}
          </div>
          <p className="text-xs text-gray-400 mt-2">{water} of {waterData.goal} glasses</p>
        </div>

        <div className="mt-4">
          <p className="font-bold text-[#1F2937] mb-3">🍽 Today's Meals</p>
          <div className="flex flex-col gap-2">
            {meals.map((m) => <MealCard key={m.id} {...m} />)}
          </div>
        </div>

        <div className="bg-[#22C55E] rounded-2xl p-4 mt-4">
          <p className="text-white font-semibold text-sm">💡 You're low on protein today.</p>
          <p className="text-green-100 text-xs mt-1">Try adding eggs or grilled chicken to dinner.</p>
          <p className="text-green-200 text-xs mt-1 font-medium">Powered by Gemini AI ✨</p>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
