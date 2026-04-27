import { useLocation, useNavigate } from "react-router-dom";

const tabs = [
  { label: "Home", emoji: "🏠", path: "/dashboard" },
  { label: "Log Food", emoji: "📷", path: "/log" },
  { label: "Habits", emoji: "✅", path: "/habits" },
  { label: "Coach", emoji: "🤖", path: "/chat" },
];

export default function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  return (
    <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] bg-[#1F2937] flex justify-around items-center py-3 z-50">
      {tabs.map((tab) => {
        const active = location.pathname === tab.path;
        return (
          <button
            key={tab.path}
            onClick={() => navigate(tab.path)}
            className="flex flex-col items-center gap-1"
          >
            <span className="text-xl">{tab.emoji}</span>
            <span className={`text-xs font-medium ${active ? "text-[#22C55E]" : "text-gray-400"}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
