import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { saveProfile } from "../services/db";

const STEPS = ["basics", "body", "goal"];

function calcCalorieGoal(age, gender, weight, height, activity, goal) {
  // Harris-Benedict BMR
  let bmr =
    gender === "male"
      ? 88.362 + 13.397 * weight + 4.799 * height - 5.677 * age
      : 447.593 + 9.247 * weight + 3.098 * height - 4.33 * age;

  const multipliers = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, very_active: 1.9 };
  const tdee = bmr * (multipliers[activity] || 1.55);

  if (goal === "lose") return Math.round(tdee - 500);
  if (goal === "gain") return Math.round(tdee + 300);
  return Math.round(tdee);
}

export default function Onboarding() {
  const { user, setProfile } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: user?.displayName?.split(" ")[0] || "",
    age: "",
    gender: "male",
    weight: "",
    height: "",
    activityLevel: "moderate",
    goal: "maintain",
  });

  const set = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const next = () => setStep((s) => s + 1);
  const back = () => setStep((s) => s - 1);

  const finish = async () => {
    setSaving(true);
    setError("");
    try {
      const calorieGoal = calcCalorieGoal(
        Number(form.age),
        form.gender,
        Number(form.weight),
        Number(form.height),
        form.activityLevel,
        form.goal,
      );
      const profileData = { ...form, calorieGoal, onboarded: true };
      await saveProfile(user.uid, profileData);
      setProfile(profileData);
      navigate("/dashboard", { replace: true });
    } catch (e) {
      setError("Failed to save. Please try again.");
      setSaving(false);
    }
  };

  const inputCls = "w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-[#1F2937] outline-none focus:border-[#22C55E] transition-colors";
  const labelCls = "block text-sm font-semibold text-gray-600 mb-1";

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col px-6 pt-10 pb-10">
      <div className="mb-8">
        <div className="flex gap-1.5 mb-6">
          {STEPS.map((_, i) => (
            <div key={i} className={`h-1.5 rounded-full flex-1 transition-colors ${i <= step ? "bg-[#22C55E]" : "bg-gray-200"}`} />
          ))}
        </div>
        <span className="text-xs font-semibold text-[#22C55E] uppercase tracking-wider">
          Step {step + 1} of {STEPS.length}
        </span>
      </div>

      {step === 0 && (
        <div className="flex-1 flex flex-col gap-5">
          <div>
            <h2 className="text-2xl font-bold text-[#1F2937]">Welcome! What's your name?</h2>
            <p className="text-gray-500 text-sm mt-1">Let's personalise your experience.</p>
          </div>
          <div>
            <label className={labelCls}>First name</label>
            <input className={inputCls} value={form.name} onChange={(e) => set("name", e.target.value)} placeholder="e.g. Alex" />
          </div>
          <div>
            <label className={labelCls}>Age</label>
            <input className={inputCls} type="number" value={form.age} onChange={(e) => set("age", e.target.value)} placeholder="e.g. 28" min="10" max="100" />
          </div>
          <div>
            <label className={labelCls}>Gender</label>
            <div className="flex gap-3">
              {["male", "female"].map((g) => (
                <button
                  key={g}
                  onClick={() => set("gender", g)}
                  className={`flex-1 py-3 rounded-xl font-semibold text-sm capitalize transition-all ${form.gender === g ? "bg-[#22C55E] text-white" : "bg-white border-2 border-gray-200 text-gray-500"}`}
                >
                  {g === "male" ? "♂ Male" : "♀ Female"}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 1 && (
        <div className="flex-1 flex flex-col gap-5">
          <div>
            <h2 className="text-2xl font-bold text-[#1F2937]">Your body stats</h2>
            <p className="text-gray-500 text-sm mt-1">We'll use these to calculate your calorie goal.</p>
          </div>
          <div>
            <label className={labelCls}>Weight (kg)</label>
            <input className={inputCls} type="number" value={form.weight} onChange={(e) => set("weight", e.target.value)} placeholder="e.g. 70" />
          </div>
          <div>
            <label className={labelCls}>Height (cm)</label>
            <input className={inputCls} type="number" value={form.height} onChange={(e) => set("height", e.target.value)} placeholder="e.g. 175" />
          </div>
          <div>
            <label className={labelCls}>Activity level</label>
            <div className="flex flex-col gap-2">
              {[
                { value: "sedentary", label: "Sedentary", desc: "Little or no exercise" },
                { value: "light", label: "Lightly active", desc: "1–3 days/week" },
                { value: "moderate", label: "Moderately active", desc: "3–5 days/week" },
                { value: "active", label: "Very active", desc: "6–7 days/week" },
              ].map((a) => (
                <button
                  key={a.value}
                  onClick={() => set("activityLevel", a.value)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 transition-all text-left ${form.activityLevel === a.value ? "border-[#22C55E] bg-[#F0FDF4]" : "border-gray-200 bg-white"}`}
                >
                  <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 ${form.activityLevel === a.value ? "border-[#22C55E] bg-[#22C55E]" : "border-gray-300"}`} />
                  <div>
                    <p className="font-semibold text-sm text-[#1F2937]">{a.label}</p>
                    <p className="text-xs text-gray-400">{a.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex-1 flex flex-col gap-5">
          <div>
            <h2 className="text-2xl font-bold text-[#1F2937]">What's your goal?</h2>
            <p className="text-gray-500 text-sm mt-1">We'll set a personalised daily calorie target.</p>
          </div>
          <div className="flex flex-col gap-3">
            {[
              { value: "lose", emoji: "⬇️", label: "Lose weight", desc: "Calorie deficit — lose ~0.5kg/week" },
              { value: "maintain", emoji: "⚖️", label: "Maintain weight", desc: "Stay at your current weight" },
              { value: "gain", emoji: "⬆️", label: "Gain muscle", desc: "Calorie surplus — build strength" },
            ].map((g) => (
              <button
                key={g.value}
                onClick={() => set("goal", g.value)}
                className={`flex items-center gap-4 px-4 py-4 rounded-2xl border-2 transition-all text-left ${form.goal === g.value ? "border-[#22C55E] bg-[#F0FDF4]" : "border-gray-200 bg-white"}`}
              >
                <span className="text-3xl">{g.emoji}</span>
                <div>
                  <p className="font-bold text-[#1F2937]">{g.label}</p>
                  <p className="text-xs text-gray-400">{g.desc}</p>
                </div>
              </button>
            ))}
          </div>
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </div>
      )}

      <div className="mt-6 flex gap-3">
        {step > 0 && (
          <button
            onClick={back}
            className="flex-1 border-2 border-gray-200 text-gray-600 py-4 rounded-2xl font-bold text-sm"
          >
            Back
          </button>
        )}
        {step < STEPS.length - 1 ? (
          <button
            onClick={next}
            disabled={
              (step === 0 && (!form.name.trim() || !form.age)) ||
              (step === 1 && (!form.weight || !form.height))
            }
            className="flex-1 bg-[#22C55E] text-white py-4 rounded-2xl font-bold text-sm disabled:opacity-50"
          >
            Continue →
          </button>
        ) : (
          <button
            onClick={finish}
            disabled={saving}
            className="flex-1 bg-[#22C55E] text-white py-4 rounded-2xl font-bold text-sm disabled:opacity-60"
          >
            {saving ? "Saving…" : "Start tracking 🚀"}
          </button>
        )}
      </div>
    </div>
  );
}
