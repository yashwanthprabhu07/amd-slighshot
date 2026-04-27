export default function MealCard({ emoji, name, kcal, logged }) {
  return (
    <div className="flex items-center justify-between bg-white border border-gray-100 rounded-xl px-4 py-3 shadow-sm">
      <div className="flex items-center gap-3">
        <span className="text-2xl">{emoji}</span>
        <div>
          <p className="font-semibold text-[#1F2937] text-sm">{name}</p>
          <p className="text-xs text-[#F97316] font-medium">{kcal} kcal</p>
        </div>
      </div>
      {logged ? (
        <div className="w-8 h-8 rounded-full bg-[#22C55E] flex items-center justify-center">
          <span className="text-white text-sm">✓</span>
        </div>
      ) : (
        <button className="w-8 h-8 rounded-full bg-[#22C55E] flex items-center justify-center">
          <span className="text-white text-lg leading-none">+</span>
        </button>
      )}
    </div>
  );
}
