"use client";

import dynamic from "next/dynamic";

const GlobeCanvas = dynamic(() => import("./GlobeCanvas"), { ssr: false });

const stats = [
  { value: "15K+", label: "Routes Covered", icon: "✈" },
  { value: "190+", label: "Countries", icon: "🌍" },
  { value: "2.4M", label: "Journeys Planned", icon: "📦" },
  { value: "99.8%", label: "Uptime SLA", icon: "⚡" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-6 pt-[120px] pb-20"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 z-0 opacity-60"
        style={{
          backgroundImage:
            "linear-gradient(rgba(0,212,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.03) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Gradient accents */}
      <div className="absolute left-[-20%] top-[10%] w-[600px] h-[600px] rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, rgba(0,102,255,0.12) 0%, transparent 70%)" }} />
      <div className="absolute right-[-10%] bottom-0 w-[500px] h-[500px] rounded-full pointer-events-none z-0"
        style={{ background: "radial-gradient(circle, rgba(124,58,237,0.10) 0%, transparent 70%)" }} />

      {/* Top pill label */}
      <div className="relative z-10 flex items-center gap-2.5 mb-10 px-[18px] py-2 bg-[rgba(0,212,255,0.05)] border border-[rgba(0,212,255,0.15)] rounded-[30px]">
        <span className="w-2 h-2 rounded-full bg-[#00ff87] animate-[blink_1.5s_ease-in-out_infinite] inline-block" />
        <span className="font-['JetBrains_Mono'] text-[12px] text-[#00d4ff] tracking-[0.1em]">
          AI-POWERED LOGISTICS INTELLIGENCE
        </span>
      </div>

      {/* Main content grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-[60px] items-center max-w-[1280px] w-full">

        {/* Left — text */}
        <div className="animate-[fade-in-up_0.8s_ease_forwards]">
          {/* Badges */}
          <div className="flex gap-2.5 mb-6 flex-wrap">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] tracking-[0.05em] bg-[rgba(0,212,255,0.15)] text-[#00d4ff] border border-[rgba(0,212,255,0.3)]">
              HACKATHON 2026
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] tracking-[0.05em] bg-[rgba(124,58,237,0.15)] text-[#a78bfa] border border-[rgba(124,58,237,0.3)]">
              LangGraph Powered
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-[clamp(38px,5vw,68px)] font-black leading-[1.05] tracking-[-0.03em] mb-6 font-['Space_Grotesk']">
            <span className="block text-[#e8f0fe]">Global Transit.</span>
            <span className="block bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
              AI Precision.
            </span>
          </h1>

          <p className="text-[17px] text-[#8ba0c4] leading-[1.7] mb-10 max-w-[500px]">
            Orchestrate complex travel and logistics journeys with multi-agent AI.
            Real-time flights, hotel intelligence, and automated dispatch — all in one platform.
          </p>

          {/* CTAs */}
          <div className="flex gap-4 flex-wrap mb-12">
            <a
              href="#search"
              id="hero-search-cta"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-[15px] font-bold font-['Space_Grotesk'] rounded-xl bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-[#020812] no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,212,255,0.4)]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <circle cx="11" cy="11" r="8" /><path d="M21 21l-4.35-4.35" />
              </svg>
              Search Journeys
            </a>
            <a
              href="#dashboard"
              id="hero-dashboard-cta"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 text-[15px] font-semibold font-['Space_Grotesk'] rounded-xl bg-transparent border border-[rgba(0,212,255,0.3)] text-[#00d4ff] no-underline transition-all duration-300 hover:bg-[rgba(0,212,255,0.1)] hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" />
              </svg>
              Live Dashboard
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col gap-1">
                <span className="font-['JetBrains_Mono'] text-[26px] font-black text-[#e8f0fe] tracking-[-0.02em]">
                  {s.value}
                </span>
                <span className="text-[12px] text-[#4a6080] font-medium">
                  {s.icon} {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Globe */}
        <div className="hidden lg:flex justify-center items-center relative animate-[fade-in-up_0.8s_ease_0.2s_both]">
          <div className="w-[480px] h-[480px] relative animate-[float_6s_ease-in-out_infinite]">
            {/* Spinning rings */}
            <div className="absolute inset-[-20px] rounded-full border border-[rgba(0,212,255,0.12)] animate-[spin-slow_20s_linear_infinite]"
              style={{ "--tw-content": "''" } as React.CSSProperties}>
              <div className="absolute top-[10%] left-[-4px] w-2 h-2 bg-[#00d4ff] rounded-full shadow-[0_0_12px_#00d4ff]" />
            </div>
            <div className="absolute inset-[-44px] rounded-full border border-[rgba(0,102,255,0.08)] animate-[spin-slow_35s_linear_infinite_reverse]" />
            <GlobeCanvas />
          </div>

          {/* Floating card 1 */}
          <div className="absolute bottom-10 left-[-30px] z-10 p-3.5 min-w-[160px] bg-[rgba(10,22,40,0.7)] border border-[rgba(0,212,255,0.1)] backdrop-blur-xl rounded-2xl animate-[float_5s_ease-in-out_1s_infinite]">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] bg-[rgba(0,255,135,0.15)] text-[#00ff87] border border-[rgba(0,255,135,0.3)]">
              ON TIME
            </span>
            <div className="mt-2 text-[13px] font-semibold text-[#e8f0fe]">AI7 → DEL → DXB</div>
            <div className="font-['JetBrains_Mono'] text-[11px] text-[#8ba0c4] mt-1">ETA: 02:45 UTC</div>
          </div>

          {/* Floating card 2 */}
          <div className="absolute top-[60px] right-[-20px] z-10 p-3.5 min-w-[120px] text-center bg-[rgba(10,22,40,0.7)] border border-[rgba(0,212,255,0.1)] backdrop-blur-xl rounded-2xl animate-[float_4s_ease-in-out_0.5s_infinite]">
            <div className="text-[12px] text-[#8ba0c4] mb-1">Route Optimized</div>
            <div className="font-['JetBrains_Mono'] text-[20px] font-black text-[#00d4ff]">-23%</div>
            <div className="text-[11px] text-[#8ba0c4]">Cost savings</div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
        <div className="w-px h-10 bg-gradient-to-b from-[rgba(0,212,255,0.6)] to-transparent animate-[blink_2s_ease-in-out_infinite]" />
        <span className="font-['JetBrains_Mono'] text-[11px] text-[#4a6080] tracking-[0.1em]">SCROLL</span>
      </div>
    </section>
  );
}
