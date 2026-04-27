export default function HabitItem({ icon, label, done, onToggle }) {
  return (
    <div className="flex items-center justify-between bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="text-xl">{icon}</span>
        <p className="font-semibold text-[#1F2937] text-sm">{label}</p>
      </div>
      <button
        onClick={onToggle}
        className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
          done ? "bg-[#22C55E] border-[#22C55E]" : "border-gray-300 bg-white"
        }`}
      >
        {done && <span className="text-white text-sm">✓</span>}
      </button>
    </div>
  );
}
