"use client";

import { useEffect, useState } from "react";

const kpiCards = [
  { label: "Active Flights", value: 1842, unit: "", icon: "✈️", trend: "+4.2%", trendUp: true, accentClass: "text-[#00d4ff]", glowBg: "rgba(0,212,255,0.06)" },
  { label: "On-Time Rate",  value: 94.7,  unit: "%",  icon: "⏱️", trend: "+1.1%", trendUp: true,  accentClass: "text-[#00ff87]", glowBg: "rgba(0,255,135,0.06)" },
  { label: "Delayed Flights",value: 127,  unit: "",   icon: "⚠️", trend: "-8.3%", trendUp: false, accentClass: "text-[#ff6b2b]", glowBg: "rgba(255,107,43,0.06)" },
  { label: "Cargo Tonnage", value: 28.4,  unit: "K MT",icon: "📦", trend: "+12.6%",trendUp: true, accentClass: "text-[#a78bfa]", glowBg: "rgba(124,58,237,0.06)" },
];

const activities = [
  { time: "17:42", event: "AI Agent booked 3 flights for route DEL→LHR", type: "success" },
  { time: "17:39", event: "Route optimization saved $1,240 for BOM→JFK", type: "info" },
  { time: "17:35", event: "EK-501 delayed by 25 min — passengers notified", type: "warning" },
  { time: "17:28", event: "New cargo manifest uploaded: 142 packages", type: "info" },
  { time: "17:20", event: "SendGrid email dispatched for travel plan #9821", type: "success" },
  { time: "17:15", event: "AI detected optimal hotel cluster in Amsterdam", type: "success" },
  { time: "17:08", event: "SERPAPI query: Google Flights Singapore→Tokyo", type: "info" },
];

const airlines = [
  { name: "Emirates",      flights: 342, share: 18.5, color: "#00d4ff" },
  { name: "IndiGo",        flights: 287, share: 15.6, color: "#0066ff" },
  { name: "Air India",     flights: 221, share: 12.0, color: "#7c3aed" },
  { name: "Singapore Air", flights: 198, share: 10.7, color: "#ff6b2b" },
  { name: "Delta",         flights: 175, share: 9.5,  color: "#00ff87" },
];

const dotColor: Record<string, string> = {
  success: "bg-[#00ff87]",
  info:    "bg-[#00d4ff]",
  warning: "bg-[#ff6b2b]",
};

function useCountUp(target: number, duration = 1800) {
  const [val, setVal] = useState(0);
  useEffect(() => {
    let cur = 0;
    const step = target / (duration / 16);
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { setVal(target); clearInterval(t); }
      else setVal(parseFloat(cur.toFixed(1)));
    }, 16);
    return () => clearInterval(t);
  }, [target, duration]);
  return val;
}

function KpiCard({ card }: { card: (typeof kpiCards)[0] }) {
  const animated = useCountUp(card.value);
  return (
    <div
      className="relative p-6 rounded-2xl border border-[rgba(0,212,255,0.1)] backdrop-blur-xl overflow-hidden transition-all duration-300 hover:-translate-y-0.5 hover:border-[rgba(0,212,255,0.3)] hover:shadow-[0_0_30px_rgba(0,212,255,0.1)]"
      style={{ background: "rgba(10,22,40,0.7)" }}
    >
      <div className="absolute top-0 right-0 w-20 h-20 rounded-full opacity-[0.06]"
        style={{ background: card.glowBg, transform: "translate(20px,-20px)" }} />
      <div className="flex justify-between items-center mb-4">
        <span className="text-2xl">{card.icon}</span>
        <span className={`font-['JetBrains_Mono'] text-[12px] font-bold px-2 py-0.5 rounded-md ${card.trendUp ? "text-[#00ff87] bg-[rgba(0,255,135,0.1)]" : "text-[#ff6b2b] bg-[rgba(255,107,43,0.1)]"}`}>
          {card.trendUp ? "↑" : "↓"} {card.trend}
        </span>
      </div>
      <div className={`font-['JetBrains_Mono'] text-[36px] font-black tracking-[-0.03em] text-[#e8f0fe] mb-1`}>
        {animated.toLocaleString()}{card.unit}
      </div>
      <div className="text-[13px] text-[#4a6080] font-medium mb-4">{card.label}</div>
      <div className="h-[3px] bg-[rgba(255,255,255,0.05)] rounded-sm overflow-hidden">
        <div className={`h-full rounded-sm opacity-60 transition-all duration-[1500ms] ease-out ${card.accentClass.replace("text-", "bg-")}`}
          style={{ width: "75%" }} />
      </div>
    </div>
  );
}

const workflowNodes = [
  { node: "User Input",      desc: "Natural language query",     color: "#00d4ff" },
  { node: "Tools LLM",       desc: "GPT-4o calls tools",         color: "#0066ff" },
  { node: "Flights Finder",  desc: "SERPAPI → Google Flights",   color: "#7c3aed" },
  { node: "Hotels Finder",   desc: "SERPAPI → Google Hotels",    color: "#7c3aed" },
  { node: "Email Sender",    desc: "SendGrid HTML dispatch",     color: "#ff6b2b" },
  { node: "END",             desc: "Human-in-loop approval",     color: "#00ff87" },
];

export default function DashboardSection() {
  return (
    <section id="dashboard" className="py-24">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-block mb-3 px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] tracking-[0.05em] bg-[rgba(124,58,237,0.15)] text-[#a78bfa] border border-[rgba(124,58,237,0.3)]">
            TRANSIT DASHBOARD
          </span>
          <h2 className="font-['Space_Grotesk'] text-[clamp(26px,3.5vw,44px)] font-black text-[#e8f0fe] tracking-[-0.03em] mb-3">
            Operations{" "}
            <span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">
              Control Center
            </span>
          </h2>
          <p className="text-[15px] text-[#4a6080]">Real-time logistics intelligence and AI-agent activity feed</p>
        </div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-7">
          {kpiCards.map((c) => <KpiCard key={c.label} card={c} />)}
        </div>

        {/* Lower grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-[1fr_1fr_280px] gap-5">
          {/* Activity feed */}
          <div className="bg-[rgba(10,22,40,0.7)] border border-[rgba(0,212,255,0.1)] backdrop-blur-xl rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-[rgba(0,212,255,0.07)]">
              <span className="text-[15px] font-bold text-[#e8f0fe]">🤖 AI Agent Activity</span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] bg-[rgba(0,255,135,0.15)] text-[#00ff87] border border-[rgba(0,255,135,0.3)]">
                <span className="w-2 h-2 rounded-full bg-[#00ff87] animate-[blink_1.5s_ease-in-out_infinite]" />Live
              </span>
            </div>
            <div className="flex flex-col gap-3">
              {activities.map((a, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="font-['JetBrains_Mono'] text-[11px] text-[#4a6080] min-w-[40px] pt-0.5">{a.time}</span>
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 mt-[5px] ${dotColor[a.type]}`} />
                  <span className="text-[13px] text-[#8ba0c4] leading-[1.5]">{a.event}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Airlines */}
          <div className="bg-[rgba(10,22,40,0.7)] border border-[rgba(0,212,255,0.1)] backdrop-blur-xl rounded-2xl p-6">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-[rgba(0,212,255,0.07)]">
              <span className="text-[15px] font-bold text-[#e8f0fe]">✈ Top Airlines Today</span>
              <span className="font-['JetBrains_Mono'] text-[11px] text-[#4a6080]">by volume</span>
            </div>
            <div className="flex flex-col gap-4">
              {airlines.map((a, i) => (
                <div key={a.name} className="flex gap-3.5 items-start">
                  <span className="font-['JetBrains_Mono'] text-[13px] text-[#4a6080] pt-0.5 min-w-[28px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <div className="flex justify-between mb-1.5">
                      <span className="text-[13px] font-semibold text-[#c8d8ef]">{a.name}</span>
                      <span className="font-['JetBrains_Mono'] text-[12px] font-bold" style={{ color: a.color }}>
                        {a.flights} flights
                      </span>
                    </div>
                    <div className="h-1 bg-[rgba(255,255,255,0.05)] rounded-sm overflow-hidden">
                      <div className="h-full rounded-sm opacity-70 transition-all duration-[1500ms]"
                        style={{ width: `${a.share * 4}%`, background: a.color }} />
                    </div>
                    <span className="font-['JetBrains_Mono'] text-[11px] text-[#4a6080] mt-1 block">{a.share}% market share</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* LangGraph Workflow */}
          <div className="bg-[rgba(10,22,40,0.7)] border border-[rgba(0,212,255,0.1)] backdrop-blur-xl rounded-2xl p-6 xl:col-auto lg:col-span-2">
            <div className="flex items-center justify-between mb-5 pb-4 border-b border-[rgba(0,212,255,0.07)]">
              <span className="text-[15px] font-bold text-[#e8f0fe]">🔗 LangGraph Workflow</span>
            </div>
            <div className="flex flex-col items-center gap-0">
              {workflowNodes.map((step, i) => (
                <div key={step.node} className="flex flex-col items-center w-full">
                  <div
                    className="w-full px-3.5 py-2.5 rounded-[10px] flex flex-col bg-[rgba(6,14,31,0.6)] border transition-transform duration-200 hover:scale-[1.02] cursor-default"
                    style={{ borderColor: step.color, color: step.color }}
                  >
                    <span className="font-['JetBrains_Mono'] text-[12px] font-bold">{step.node}</span>
                    <span className="text-[10px] text-[#4a6080] mt-0.5">{step.desc}</span>
                  </div>
                  {i < workflowNodes.length - 1 && (
                    <div className="text-sm my-1 opacity-40" style={{ color: step.color }}>▼</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
