"use client";

import { useState } from "react";

const popularRoutes = [
  { from: "DEL", to: "DXB", label: "Delhi → Dubai" },
  { from: "BOM", to: "LHR", label: "Mumbai → London" },
  { from: "JFK", to: "CDG", label: "New York → Paris" },
  { from: "SIN", to: "NRT", label: "Singapore → Tokyo" },
];

const tabs = ["Flights", "Hotels", "Multi-City", "Cargo"];

export default function SearchSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [query, setQuery] = useState("");
  const [tripType, setTripType] = useState<"round" | "one">("round");
  const [passengers, setPassengers] = useState(1);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 2200));
    setResult(
      `🤖 AI Agent Analysis Complete\n\nBased on your query: "${query}"\n\n✈️ Top Flights Found:\n• IndiGo 6E-201 | DEL → DXB | 14:30 → 17:00 | ₹12,450\n• Air India AI-995 | BOM → LHR | 23:15 → 05:40+1 | ₹54,200\n• Emirates EK-501 | DEL → DXB | 07:55 → 10:30 | $342\n\n🏨 Hotels Matched:\n• Burj Al Arab, Dubai — ★★★★★ | $650/night\n• The Leela Palace, Delhi — ★★★★★ | ₹18,500/night\n• Sofitel, London — ★★★★ | £320/night\n\n⚡ Powered by LangGraph multi-agent orchestration`
    );
    setLoading(false);
  };

  const agentSteps = [
    "🔍 Querying flight databases...",
    "🏨 Scanning hotel inventory...",
    "🤖 Optimizing with AI agents...",
    "📊 Compiling results...",
  ];

  return (
    <section id="search" className="py-24 px-6 max-w-[1280px] mx-auto">
      {/* Header */}
      <div className="text-center mb-12 flex flex-col items-center gap-4">
        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] tracking-[0.05em] bg-[rgba(0,212,255,0.15)] text-[#00d4ff] border border-[rgba(0,212,255,0.3)]">
          AI SEARCH ENGINE
        </span>
        <h2 className="font-['Space_Grotesk'] text-[clamp(28px,4vw,48px)] font-black text-[#e8f0fe] tracking-[-0.03em]">
          Intelligent Journey{" "}
          <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
            Planner
          </span>
        </h2>
        <p className="text-[16px] text-[#8ba0c4] max-w-[500px] leading-[1.7]">
          Describe your travel needs in plain English. Our multi-agent AI handles the rest.
        </p>
      </div>

      {/* Search Panel */}
      <div className="bg-[rgba(10,22,40,0.7)] border border-[rgba(0,212,255,0.1)] backdrop-blur-xl rounded-[20px] p-8">
        {/* Tabs */}
        <div className="flex gap-1 bg-[rgba(6,14,31,0.6)] p-1 rounded-xl w-fit mb-6">
          {tabs.map((t, i) => (
            <button
              key={t}
              id={`search-tab-${t.toLowerCase()}`}
              onClick={() => setActiveTab(i)}
              className={`px-5 py-2 rounded-[9px] text-[14px] font-semibold font-['Space_Grotesk'] cursor-pointer transition-all duration-250 border ${
                activeTab === i
                  ? "bg-[rgba(0,212,255,0.12)] text-[#00d4ff] border-[rgba(0,212,255,0.2)]"
                  : "bg-transparent text-[#4a6080] border-transparent hover:text-[#8ba0c4]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Options row */}
        <div className="flex items-center gap-6 mb-6 flex-wrap">
          <div className="flex gap-1">
            {(["round", "one"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setTripType(type)}
                className={`px-4 py-1.5 rounded-lg text-[13px] font-medium font-['Inter'] cursor-pointer transition-all duration-200 border ${
                  tripType === type
                    ? "border-[rgba(0,212,255,0.3)] text-[#00d4ff] bg-[rgba(0,212,255,0.06)]"
                    : "border-transparent text-[#4a6080] bg-transparent hover:text-[#8ba0c4]"
                }`}
              >
                {type === "round" ? "↔ Round Trip" : "→ One Way"}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-[#8ba0c4] text-[13px]">Passengers:</span>
            <button
              onClick={() => setPassengers(Math.max(1, passengers - 1))}
              className="w-7 h-7 rounded-full bg-[rgba(0,212,255,0.08)] border border-[rgba(0,212,255,0.2)] text-[#00d4ff] text-base leading-none cursor-pointer flex items-center justify-center hover:bg-[rgba(0,212,255,0.18)] transition-colors"
            >−</button>
            <span className="font-['JetBrains_Mono'] text-[15px] font-bold text-[#e8f0fe] min-w-[20px] text-center">
              {passengers}
            </span>
            <button
              onClick={() => setPassengers(Math.min(12, passengers + 1))}
              className="w-7 h-7 rounded-full bg-[rgba(0,212,255,0.08)] border border-[rgba(0,212,255,0.2)] text-[#00d4ff] text-base leading-none cursor-pointer flex items-center justify-center hover:bg-[rgba(0,212,255,0.18)] transition-colors"
            >+</button>
          </div>
        </div>

        {/* Query + Button */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 items-end mb-6">
          <div className="relative">
            <div className="absolute top-3.5 left-3.5 z-10 opacity-70">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#00d4ff" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 1v4M12 19v4M1 12h4M19 12h4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M16.95 7.05l2.83-2.83M4.22 19.78l2.83-2.83" />
              </svg>
            </div>
            <textarea
              id="ai-travel-query"
              rows={4}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. I want to fly from Mumbai to Amsterdam on Oct 15, returning Oct 22, for 2 adults. Find business class flights and 5-star hotels near the city centre."
              className="w-full pl-12 pr-4 py-3.5 bg-[rgba(6,14,31,0.8)] border border-[rgba(0,212,255,0.1)] text-[#e8f0fe] font-['Inter'] text-[14px] rounded-[10px] outline-none resize-none transition-all duration-300 placeholder-[#4a6080] focus:border-[#00d4ff] focus:shadow-[0_0_0_3px_rgba(0,212,255,0.1)] leading-relaxed min-h-[100px]"
            />
          </div>
          <button
            id="search-submit-btn"
            onClick={handleSearch}
            disabled={loading || !query.trim()}
            className="h-[100px] min-w-[140px] px-8 flex flex-col items-center justify-center gap-2 font-bold font-['Space_Grotesk'] text-[15px] text-[#020812] bg-gradient-to-r from-[#00d4ff] to-[#0066ff] rounded-xl border-0 cursor-pointer transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,212,255,0.4)] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {loading ? (
              <span className="w-6 h-6 border-2 border-[rgba(2,8,18,0.3)] border-t-[rgba(2,8,18,0.9)] rounded-full animate-spin block" />
            ) : (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
                Ask AI Agent
              </>
            )}
          </button>
        </div>

        {/* Quick routes */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="font-['JetBrains_Mono'] text-[11px] text-[#4a6080] tracking-[0.08em]">
            POPULAR ROUTES
          </span>
          {popularRoutes.map((r) => (
            <button
              key={r.label}
              onClick={() => setQuery(`Find me flights ${r.label} and hotels near the city centre`)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[rgba(6,14,31,0.8)] border border-[rgba(0,212,255,0.1)] rounded-[20px] cursor-pointer transition-all duration-200 hover:border-[rgba(0,212,255,0.3)] hover:bg-[rgba(0,212,255,0.06)] font-['Inter']"
            >
              <span className="font-['JetBrains_Mono'] text-[11px] text-[#00d4ff]">{r.from}</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#4a6080" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
              <span className="font-['JetBrains_Mono'] text-[11px] text-[#00d4ff]">{r.to}</span>
            </button>
          ))}
        </div>
      </div>

      {/* AI Result */}
      {(loading || result) && (
        <div className="mt-6 bg-[rgba(10,22,40,0.7)] border border-[rgba(0,212,255,0.1)] backdrop-blur-xl rounded-[20px] p-7 animate-[fade-in-up_0.5s_ease_forwards]">
          {loading ? (
            <div className="flex flex-col gap-3">
              {agentSteps.map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-3 text-[14px] text-[#8ba0c4] animate-[fade-in-up_0.5s_ease_both]"
                  style={{ animationDelay: `${i * 0.5}s` }}
                >
                  <span className="w-2 h-2 rounded-full bg-[#00d4ff] flex-shrink-0 animate-[pulse-glow_1.5s_ease-in-out_infinite]" />
                  {step}
                </div>
              ))}
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-5 pb-4 border-b border-[rgba(0,212,255,0.07)]">
                <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] bg-[rgba(0,255,135,0.15)] text-[#00ff87] border border-[rgba(0,255,135,0.3)]">
                  <span className="w-2 h-2 rounded-full bg-[#00ff87] animate-[blink_1.5s_ease-in-out_infinite]" />
                  AI Response
                </span>
                <button
                  id="result-email-btn"
                  className="flex items-center gap-2 px-4 py-2 text-[13px] font-semibold font-['Space_Grotesk'] bg-transparent border border-[rgba(0,212,255,0.3)] text-[#00d4ff] rounded-[10px] cursor-pointer transition-all duration-300 hover:bg-[rgba(0,212,255,0.1)]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Send via Email
                </button>
              </div>
              <pre className="font-['Inter'] text-[14px] leading-[1.8] text-[#c8d8ef] whitespace-pre-wrap break-words">
                {result}
              </pre>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
