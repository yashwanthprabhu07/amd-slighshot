import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";

export default function Landing() {
  const { user, profile, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user && profile?.onboarded) navigate("/dashboard", { replace: true });
    else if (user && !profile?.onboarded) navigate("/onboarding", { replace: true });
  }, [user, profile, navigate]);

  if (user === undefined) return <LoadingSpinner />;

  const handleSignIn = async () => {
    setError("");
    setSigningIn(true);
    try {
      await signInWithGoogle();
    } catch (e) {
      setError("Sign-in failed. Please try again.");
      setSigningIn(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <nav className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
        <span className="text-xl font-bold text-[#22C55E]">🥗 NutriAI</span>
        <button
          onClick={handleSignIn}
          disabled={signingIn}
          className="bg-[#22C55E] text-white px-4 py-2 rounded-xl text-sm font-semibold disabled:opacity-60"
        >
          {signingIn ? "..." : "Sign In"}
        </button>
      </nav>

      <div className="px-6 pt-12 pb-8 text-center">
        <div className="text-5xl mb-4">🥗</div>
        <h1 className="text-3xl font-bold text-[#1F2937] leading-tight mb-3">
          Eat Smarter.<br />Live Healthier.
        </h1>
        <p className="text-gray-500 text-sm mb-8 leading-relaxed">
          AI-powered nutrition coaching that learns your habits and helps you make better food choices every day.
        </p>

        {error && (
          <p className="text-red-500 text-sm mb-4 bg-red-50 rounded-xl px-4 py-2">{error}</p>
        )}

        <button
          onClick={handleSignIn}
          disabled={signingIn}
          className="w-full bg-white border-2 border-gray-200 text-[#1F2937] py-4 rounded-2xl font-bold text-base mb-3 flex items-center justify-center gap-3 shadow-sm disabled:opacity-60"
        >
          <svg className="w-5 h-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
          </svg>
          {signingIn ? "Signing in…" : "Continue with Google"}
        </button>
      </div>

      <div className="px-6 py-8 bg-[#F0FDF4]">
        <h2 className="text-xl font-bold text-[#1F2937] text-center mb-6">Everything you need to eat better</h2>
        <div className="flex flex-col gap-4">
          {[
            { icon: "🤖", title: "AI Food Analysis", desc: "Snap a photo and get instant nutrition breakdown powered by Gemini AI." },
            { icon: "📊", title: "Habit Tracking", desc: "Build lasting habits with daily streaks and weekly progress charts." },
            { icon: "💬", title: "Personal Food Coach", desc: "Chat with your AI coach for personalized meal suggestions." },
          ].map((f) => (
            <div key={f.title} className="bg-white rounded-2xl p-5 shadow-sm">
              <div className="text-3xl mb-2">{f.icon}</div>
              <h3 className="font-bold text-[#1F2937] mb-1">{f.title}</h3>
              <p className="text-gray-500 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#111827] px-6 py-6 text-center">
        <p className="text-gray-400 text-sm">Built with Firebase &amp; Gemini AI ☁️</p>
        <p className="text-gray-600 text-xs mt-1">© 2025 NutriAI. All rights reserved.</p>
      </div>
    </div>
  );
}
