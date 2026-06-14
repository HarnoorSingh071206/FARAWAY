"use client";

const features = [
  {
    icon: (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>),
    title: "Multi-Agent Orchestration", tag: "LANGGRAPH", color: "#00d4ff",
    desc: "LangGraph-powered state graph coordinates flight finders, hotel scouts, and email dispatchers in real-time parallel workflows.",
  },
  {
    icon: (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>),
    title: "Real-Time Flight Search", tag: "SERPAPI", color: "#0066ff",
    desc: "SERPAPI-powered Google Flights integration with live pricing, airline logos, direct booking links, and class availability.",
  },
  {
    icon: (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>),
    title: "Hotel Intelligence", tag: "AI RANKED", color: "#7c3aed",
    desc: "5-star to budget: find hotels by class, location, amenities with Google Hotels API. Sorted by rating, price, and proximity.",
  },
  {
    icon: (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>),
    title: "Automated Email Dispatch", tag: "SENDGRID", color: "#ff6b2b",
    desc: "Human-in-the-loop SendGrid integration generates beautiful HTML travel plans and dispatches them to any inbox instantly.",
  },
  {
    icon: (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>),
    title: "Stateful Memory", tag: "MEMORY", color: "#00ff87",
    desc: "MemorySaver checkpoint system maintains full conversation context, enabling seamless multi-turn travel planning sessions.",
  },
  {
    icon: (<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>),
    title: "Route Optimization", tag: "GPT-4o", color: "#ffd700",
    desc: "AI dynamically switches between GPT-4o model modes for tool invocation vs content generation for maximum accuracy.",
  },
];

const techStack = ["LangGraph", "OpenAI GPT-4o", "SERPAPI", "SendGrid", "Next.js", "Three.js", "Python"];

export default function FeaturesSection() {
  return (
    <section id="about" className="py-24">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block mb-3 px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] tracking-[0.05em] bg-[rgba(0,255,135,0.15)] text-[#00ff87] border border-[rgba(0,255,135,0.3)]">
            PLATFORM FEATURES
          </span>
          <h2 className="font-['Space_Grotesk'] text-[clamp(26px,3.5vw,44px)] font-black text-[#e8f0fe] tracking-[-0.03em] mb-4 leading-[1.15]">
            Everything You Need for <br />
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
              Intelligent Travel
            </span>
          </h2>
          <p className="text-[16px] text-[#4a6080] max-w-[500px] mx-auto">
            Six core capabilities working in concert to deliver seamless, AI-driven logistics
          </p>
        </div>

        {/* Feature cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mb-14">
          {features.map((f, i) => (
            <div
              key={f.title}
              className="relative group bg-[rgba(10,22,40,0.7)] border border-[rgba(0,212,255,0.1)] backdrop-blur-xl rounded-2xl p-7 overflow-hidden transition-all duration-300 hover:-translate-y-0.5 animate-[fade-in-up_0.6s_ease_both]"
              style={{
                animationDelay: `${i * 0.08}s`,
                "--hover-border": f.color,
              } as React.CSSProperties}
            >
              {/* Hover glow blob */}
              <div
                className="absolute bottom-[-40px] right-[-40px] w-[120px] h-[120px] rounded-full opacity-0 group-hover:opacity-[0.06] transition-opacity duration-300 blur-[30px]"
                style={{ background: f.color }}
              />

              {/* Icon */}
              <div
                className="w-[52px] h-[52px] rounded-[14px] flex items-center justify-center mb-4 bg-[rgba(0,0,0,0.2)]"
                style={{ color: f.color, border: `1px solid ${f.color}22` }}
              >
                {f.icon}
              </div>

              {/* Tag */}
              <div className="mb-2.5">
                <span
                  className="font-['JetBrains_Mono'] text-[10px] tracking-[0.1em]"
                  style={{ color: f.color }}
                >
                  {f.tag}
                </span>
              </div>

              <h3 className="font-['Space_Grotesk'] text-[17px] font-bold text-[#e8f0fe] mb-2.5 tracking-[-0.01em]">
                {f.title}
              </h3>
              <p className="text-[14px] text-[#4a6080] leading-[1.65]">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Tech stack */}
        <div className="flex items-center justify-center gap-3 flex-wrap p-7 border border-[rgba(0,212,255,0.08)] rounded-2xl bg-[rgba(10,22,40,0.4)]">
          <span className="font-['JetBrains_Mono'] text-[12px] text-[#4a6080] tracking-[0.08em]">BUILT WITH</span>
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-4 py-1.5 font-['JetBrains_Mono'] text-[13px] font-semibold text-[#8ba0c4] bg-[rgba(0,212,255,0.06)] border border-[rgba(0,212,255,0.15)] rounded-[20px] transition-all duration-200 hover:bg-[rgba(0,212,255,0.12)] hover:text-[#00d4ff] cursor-default"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
