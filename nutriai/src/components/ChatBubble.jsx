export default function ChatBubble({ message }) {
  const isAI = message.from === "ai";
  return (
    <div className={`flex flex-col ${isAI ? "items-start" : "items-end"} mb-3`}>
      {isAI && <span className="text-lg mb-1">🤖</span>}
      <div
        className={`rounded-2xl px-4 py-3 max-w-[80%] text-sm whitespace-pre-line ${
          isAI ? "bg-white border border-gray-200 text-[#1F2937]" : "bg-[#22C55E] text-white"
        }`}
      >
        {message.text}
      </div>
    </div>
  );
}
