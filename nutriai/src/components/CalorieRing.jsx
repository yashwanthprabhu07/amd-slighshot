export default function CalorieRing({ current, goal }) {
  const size = 160;
  const stroke = 12;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(current / goal, 1);
  const offset = circumference * (1 - progress);
  return (
    <div className="flex flex-col items-center justify-center">
      <svg width={size} height={size}>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#F3F4F6" strokeWidth={stroke} />
        <circle
          cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#22C55E"
          strokeWidth={stroke} strokeDasharray={circumference}
          strokeDashoffset={offset} strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text x="50%" y="45%" textAnchor="middle" dominantBaseline="middle"
          fontSize="22" fontWeight="700" fill="#1F2937">{current}</text>
        <text x="50%" y="62%" textAnchor="middle" dominantBaseline="middle"
          fontSize="11" fill="#9CA3AF">of {goal} kcal</text>
      </svg>
    </div>
  );
}
