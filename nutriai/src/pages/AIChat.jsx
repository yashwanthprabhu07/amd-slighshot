import { useState } from "react";
import BottomNav from "../components/BottomNav";
import ChatBubble from "../components/ChatBubble";
import { chatMessages } from "../data/mockData";

const suggestions = [
  "What should I eat for dinner?",
  "Am I getting enough protein?",
  "Suggest a healthy snack",
];

export default function AIChat() {
  const [messages, setMessages] = useState(chatMessages);
  const [input, setInput] = useState("");

  const send = () => {
    if (!input.trim()) return;
    setMessages((prev) => [...prev, { id: Date.now(), from: "user", text: input }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          from: "ai",
          text: "Great question! Based on your meals today, I recommend adding more protein. Try a grilled chicken salad or a boiled egg snack! 🥗",
        },
      ]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex flex-col pb-24">
      <div className="px-5 pt-6 pb-4 bg-white shadow-sm flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-[#22C55E] flex items-center justify-center text-xl">🤖</div>
        <div>
          <p className="font-bold text-[#1F2937]">NutriAI Coach</p>
          <span className="text-xs bg-[#F0FDF4] text-[#22C55E] px-2 py-0.5 rounded-full font-semibold">
            Powered by Gemini AI
          </span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4">
        {messages.map((m) => <ChatBubble key={m.id} message={m} />)}
      </div>

      <div className="px-5 mb-2 flex gap-2 overflow-x-auto">
        {suggestions.map((s) => (
          <button
            key={s}
            onClick={() => setInput(s)}
            className="whitespace-nowrap bg-white border border-gray-200 text-[#22C55E] text-xs font-semibold px-3 py-2 rounded-full shadow-sm"
          >
            {s}
          </button>
        ))}
      </div>

      <div className="px-5 py-3 bg-white border-t border-gray-100 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder="Ask your food coach..."
          className="flex-1 border border-gray-200 rounded-xl px-4 py-2.5 text-sm outline-none"
        />
        <button
          onClick={send}
          className="bg-[#22C55E] text-white px-4 py-2.5 rounded-xl font-bold text-lg"
        >
          ➤
        </button>
      </div>

      <BottomNav />
    </div>
  );
}
