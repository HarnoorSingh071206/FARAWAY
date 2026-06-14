"use client";

export default function Footer() {
  return (
    <footer className="pt-16 pb-0 relative bg-gradient-to-b from-transparent to-[rgba(6,14,31,0.6)]">
      <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.08)] to-transparent max-w-[1280px] mx-auto" />

      <div className="max-w-[1280px] mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-[350px_1fr] gap-[60px]">
        {/* Left */}
        <div>
          <div className="flex items-center gap-2.5 mb-4 no-underline">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke="#00d4ff" strokeWidth="1.5" />
              <path d="M14 4 L14 24 M4 14 L24 14" stroke="#00d4ff" strokeWidth="1.5" opacity="0.4" />
              <circle cx="14" cy="14" r="3" fill="#00d4ff" />
            </svg>
            <span className="font-['Space_Grotesk'] text-[20px] font-bold text-[#e8f0fe] tracking-[-0.03em]">
              Far<span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">Away</span>
            </span>
          </div>
          <p className="text-[14px] text-[#4a6080] leading-[1.7] mb-5 max-w-[280px]">
            AI-powered logistics & transit intelligence platform.
            Built for hackathon 2026 using LangGraph, OpenAI, and Three.js.
          </p>
          <div className="flex gap-2 flex-wrap">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] tracking-[0.05em] bg-[rgba(0,212,255,0.15)] text-[#00d4ff] border border-[rgba(0,212,255,0.3)]">
              HACKATHON 2026
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] tracking-[0.05em] bg-[rgba(124,58,237,0.15)] text-[#a78bfa] border border-[rgba(124,58,237,0.3)]">
              MIT LICENSE
            </span>
          </div>
        </div>

        {/* Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="flex flex-col gap-3">
            <h4 className="text-[12px] font-bold text-[#e8f0fe] tracking-[0.08em] uppercase font-['JetBrains_Mono'] mb-1">Platform</h4>
            <a href="#search" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">Search Flights</a>
            <a href="#routes" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">Live Routes</a>
            <a href="#dashboard" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">Dashboard</a>
            <a href="#about" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">Features</a>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-[12px] font-bold text-[#e8f0fe] tracking-[0.08em] uppercase font-['JetBrains_Mono'] mb-1">Technology</h4>
            <a href="https://langchain-ai.github.io/langgraph/" target="_blank" rel="noreferrer" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">LangGraph</a>
            <a href="https://serpapi.com" target="_blank" rel="noreferrer" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">SERPAPI</a>
            <a href="https://sendgrid.com" target="_blank" rel="noreferrer" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">SendGrid</a>
            <a href="https://threejs.org" target="_blank" rel="noreferrer" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">Three.js</a>
          </div>
          <div className="flex flex-col gap-3">
            <h4 className="text-[12px] font-bold text-[#e8f0fe] tracking-[0.08em] uppercase font-['JetBrains_Mono'] mb-1">Resources</h4>
            <a href="https://github.com/nirbar1985/ai-travel-agent" target="_blank" rel="noreferrer" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">GitHub Repo</a>
            <a href="https://medium.com/cyberark-engineering/building-production-ready-ai-agents-with-langgraph-a-real-life-use-case-7bda34c7f4e4" target="_blank" rel="noreferrer" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">Medium Article</a>
            <a href="#" className="text-[14px] text-[#4a6080] no-underline transition-colors duration-200 hover:text-[#8ba0c4]">API Docs</a>
          </div>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto pb-8 px-6">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[rgba(0,212,255,0.08)] to-transparent mb-6" />
        <div className="flex justify-between items-center flex-wrap gap-3">
          <span className="font-['JetBrains_Mono'] text-[12px] text-[#4a6080]">
            © 2026 FarAway. Built with ❤️ for Hackathon 2026.
          </span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#00ff87] animate-[blink_1.5s_ease-in-out_infinite]" />
            <span className="font-['JetBrains_Mono'] text-[11px] text-[#00ff87]">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
