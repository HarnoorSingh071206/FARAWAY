"use client";

const routes = [
  {
    id: "FL-7734", from: { code: "DEL", city: "New Delhi", country: "IN" },
    to: { code: "DXB", city: "Dubai", country: "AE" }, airline: "IndiGo",
    duration: "3h 45m", departure: "06:15", arrival: "08:00",
    price: "₹ 11,200", status: "ON TIME", statusColor: "bg-[rgba(0,255,135,0.15)] text-[#00ff87] border-[rgba(0,255,135,0.3)]",
    stops: "Non-stop", class: "Economy",
  },
  {
    id: "FL-0291", from: { code: "BOM", city: "Mumbai", country: "IN" },
    to: { code: "LHR", city: "London", country: "GB" }, airline: "Air India",
    duration: "9h 55m", departure: "23:15", arrival: "05:10+1",
    price: "₹ 54,890", status: "DELAYED", statusColor: "bg-[rgba(255,107,43,0.15)] text-[#ff6b2b] border-[rgba(255,107,43,0.3)]",
    stops: "1 Stop", class: "Business",
  },
  {
    id: "FL-8821", from: { code: "JFK", city: "New York", country: "US" },
    to: { code: "CDG", city: "Paris", country: "FR" }, airline: "Delta",
    duration: "7h 20m", departure: "19:45", arrival: "09:05+1",
    price: "$ 842", status: "ON TIME", statusColor: "bg-[rgba(0,255,135,0.15)] text-[#00ff87] border-[rgba(0,255,135,0.3)]",
    stops: "Non-stop", class: "First",
  },
  {
    id: "FL-5519", from: { code: "SIN", city: "Singapore", country: "SG" },
    to: { code: "NRT", city: "Tokyo", country: "JP" }, airline: "Singapore Air",
    duration: "6h 30m", departure: "09:00", arrival: "17:30",
    price: "$ 680", status: "BOARDING", statusColor: "bg-[rgba(0,212,255,0.15)] text-[#00d4ff] border-[rgba(0,212,255,0.3)]",
    stops: "Non-stop", class: "Premium",
  },
  {
    id: "FL-3305", from: { code: "DXB", city: "Dubai", country: "AE" },
    to: { code: "SYD", city: "Sydney", country: "AU" }, airline: "Emirates",
    duration: "14h 15m", departure: "14:30", arrival: "08:45+1",
    price: "$ 1,340", status: "ON TIME", statusColor: "bg-[rgba(0,255,135,0.15)] text-[#00ff87] border-[rgba(0,255,135,0.3)]",
    stops: "Non-stop", class: "Business",
  },
  {
    id: "FL-9901", from: { code: "CDG", city: "Paris", country: "FR" },
    to: { code: "GRU", city: "São Paulo", country: "BR" }, airline: "Air France",
    duration: "11h 40m", departure: "22:10", arrival: "05:50+1",
    price: "€ 960", status: "ON TIME", statusColor: "bg-[rgba(0,255,135,0.15)] text-[#00ff87] border-[rgba(0,255,135,0.3)]",
    stops: "1 Stop", class: "Economy",
  },
];

const flagMap: Record<string, string> = {
  IN: "🇮🇳", AE: "🇦🇪", GB: "🇬🇧", US: "🇺🇸",
  FR: "🇫🇷", SG: "🇸🇬", JP: "🇯🇵", AU: "🇦🇺", BR: "🇧🇷",
};

export default function RoutesSection() {
  return (
    <section
      id="routes"
      className="py-24"
      style={{
        background: "linear-gradient(180deg, #020812 0%, #060e1f 50%, #020812 100%)",
      }}
    >
      <div className="max-w-[1280px] mx-auto px-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-10 flex-wrap gap-5">
          <div>
            <span className="inline-block mb-3 px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] tracking-[0.05em] bg-[rgba(255,107,43,0.15)] text-[#ff6b2b] border border-[rgba(255,107,43,0.3)]">
              LIVE ROUTES
            </span>
            <h2 className="font-['Space_Grotesk'] text-[clamp(26px,3.5vw,44px)] font-black text-[#e8f0fe] tracking-[-0.03em] mb-2">
              Global Flight{" "}
              <span className="bg-gradient-to-r from-[#ff6b2b] to-[#ff0099] bg-clip-text text-transparent">
                Network
              </span>
            </h2>
            <p className="text-[15px] text-[#4a6080]">Real-time route tracking across 190+ countries</p>
          </div>
          <div className="flex items-center gap-2.5 px-[18px] py-2.5 bg-[rgba(0,255,135,0.05)] border border-[rgba(0,255,135,0.15)] rounded-[10px]">
            <span className="w-2 h-2 rounded-full bg-[#00ff87] animate-[blink_1.5s_ease-in-out_infinite] inline-block" />
            <span className="font-['JetBrains_Mono'] text-[12px] text-[#00ff87]">LIVE DATA</span>
            <span className="font-['JetBrains_Mono'] text-[11px] text-[#4a6080]">Updated 30s ago</span>
          </div>
        </div>

        {/* Table */}
        <div className="bg-[rgba(10,22,40,0.7)] border border-[rgba(0,212,255,0.1)] backdrop-blur-xl rounded-2xl overflow-x-auto">
          {/* Head */}
          <div className="grid gap-3 px-6 py-3.5 border-b border-[rgba(0,212,255,0.08)] text-[11px] font-bold text-[#4a6080] tracking-[0.08em] font-['JetBrains_Mono'] uppercase whitespace-nowrap"
            style={{ gridTemplateColumns: "90px 1fr 120px 90px 90px 110px 100px 80px" }}>
            <span>Flight ID</span><span>Route</span><span>Airline</span>
            <span>Schedule</span><span>Duration</span><span>Price</span>
            <span>Status</span><span>Action</span>
          </div>

          {/* Rows */}
          {routes.map((r, idx) => (
            <div
              key={r.id}
              className="grid gap-3 px-6 py-[18px] border-b border-[rgba(0,212,255,0.04)] items-center last:border-0 hover:bg-[rgba(0,212,255,0.03)] transition-colors duration-200 animate-[fade-in-up_0.5s_ease_both]"
              style={{ gridTemplateColumns: "90px 1fr 120px 90px 90px 110px 100px 80px", animationDelay: `${idx * 0.07}s` }}
            >
              {/* ID */}
              <div className="flex flex-col gap-0.5">
                <span className="font-['JetBrains_Mono'] text-[13px] font-bold text-[#00d4ff]">{r.id}</span>
                <span className="text-[11px] text-[#4a6080]">{r.class}</span>
              </div>

              {/* Route */}
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-[18px]">{flagMap[r.from.country]}</span>
                  <div>
                    <div className="font-['JetBrains_Mono'] text-[16px] font-black text-[#e8f0fe]">{r.from.code}</div>
                    <div className="text-[11px] text-[#4a6080]">{r.from.city}</div>
                  </div>
                </div>
                <div className="flex-1 flex items-center gap-1 min-w-[80px] relative">
                  <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,212,255,0.2)] to-[rgba(0,212,255,0.05)]" />
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4a6080" strokeWidth="1.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                  <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,212,255,0.05)] to-[rgba(0,212,255,0.2)]" />
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[10px] text-[#4a6080] whitespace-nowrap">{r.stops}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[18px]">{flagMap[r.to.country]}</span>
                  <div>
                    <div className="font-['JetBrains_Mono'] text-[16px] font-black text-[#e8f0fe]">{r.to.code}</div>
                    <div className="text-[11px] text-[#4a6080]">{r.to.city}</div>
                  </div>
                </div>
              </div>

              {/* Airline */}
              <div><span className="text-[13px] font-semibold text-[#c8d8ef]">{r.airline}</span></div>

              {/* Schedule */}
              <div className="flex flex-col gap-0.5">
                <div className="font-['JetBrains_Mono'] text-[14px] font-bold text-[#e8f0fe]">{r.departure}</div>
                <div className="font-['JetBrains_Mono'] text-[12px] text-[#4a6080]">{r.arrival}</div>
              </div>

              {/* Duration */}
              <div><span className="font-['JetBrains_Mono'] text-[13px] text-[#8ba0c4]">{r.duration}</span></div>

              {/* Price */}
              <div><span className="font-['JetBrains_Mono'] text-[15px] font-black text-[#ffd700]">{r.price}</span></div>

              {/* Status */}
              <div>
                <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold font-['JetBrains_Mono'] tracking-[0.05em] border ${r.statusColor}`}>
                  {r.status}
                </span>
              </div>

              {/* Action */}
              <div>
                <button
                  id={`book-flight-${r.id}`}
                  className="px-4 py-1.5 text-[12px] font-semibold font-['Space_Grotesk'] bg-transparent border border-[rgba(0,212,255,0.3)] text-[#00d4ff] rounded-lg cursor-pointer transition-all duration-300 hover:bg-[rgba(0,212,255,0.1)] whitespace-nowrap"
                >
                  Book
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
