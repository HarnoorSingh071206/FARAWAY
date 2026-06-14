"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Search", href: "#search" },
  { label: "Routes", href: "#routes" },
  { label: "Dashboard", href: "#dashboard" },
  { label: "About", href: "#about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-400 ${
        scrolled
          ? "bg-[rgba(2,8,18,0.85)] backdrop-blur-xl border-b border-[rgba(0,212,255,0.08)] shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-3"
          : "py-[18px]"
      }`}
    >
      {/* Desktop row */}
      <div className="max-w-[1280px] mx-auto px-6 flex items-center justify-between gap-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 no-underline">
          <span className="flex items-center drop-shadow-[0_0_8px_rgba(0,212,255,0.5)]">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <circle cx="14" cy="14" r="13" stroke="#00d4ff" strokeWidth="1.5" />
              <path d="M14 4 L14 24 M4 14 L24 14" stroke="#00d4ff" strokeWidth="1.5" opacity="0.4" />
              <circle cx="14" cy="14" r="3" fill="#00d4ff" />
              <path d="M8 8 L14 14 L20 8" stroke="#00d4ff" strokeWidth="1.2" fill="none" opacity="0.7" />
            </svg>
          </span>
          <span className="font-['Space_Grotesk'] text-[22px] font-bold text-[#e8f0fe] tracking-tight">
            Far<span className="bg-gradient-to-r from-[#00d4ff] to-[#0066ff] bg-clip-text text-transparent">Away</span>
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex list-none gap-2 flex-1 justify-center">
          {navLinks.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="relative text-[#8ba0c4] text-sm font-medium px-4 py-2 rounded-lg no-underline transition-all duration-250 hover:text-[#e8f0fe] hover:bg-[rgba(0,212,255,0.06)] after:content-[''] after:absolute after:bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-[#00d4ff] after:rounded-sm after:transition-all after:duration-250 hover:after:w-3/5"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA row */}
        <div className="hidden lg:flex items-center gap-4">
          <span className="flex items-center gap-1.5 font-['JetBrains_Mono'] text-[11px] font-bold text-[#00ff87] tracking-widest">
            <span className="w-2 h-2 rounded-full bg-[#00ff87] animate-[blink_1.5s_ease-in-out_infinite] inline-block" />
            LIVE
          </span>
          <a
            href="#search"
            id="nav-plan-journey"
            className="px-[22px] py-2.5 text-[13px] font-bold font-['Space_Grotesk'] rounded-[10px] bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-[#020812] no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_25px_rgba(0,212,255,0.4)] relative overflow-hidden"
          >
            Plan Journey
          </a>
        </div>

        {/* Hamburger */}
        <button
          id="nav-menu-toggle"
          className="lg:hidden flex flex-col gap-[5px] bg-transparent border-0 cursor-pointer p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 rounded-sm transition-all duration-300 ${menuOpen ? "bg-[#00d4ff] translate-y-[7px] rotate-45" : "bg-[#8ba0c4]"}`} />
          <span className={`block w-6 h-0.5 rounded-sm transition-all duration-300 bg-[#00d4ff] ${menuOpen ? "opacity-0" : "bg-[#8ba0c4] opacity-100"}`} />
          <span className={`block w-6 h-0.5 rounded-sm transition-all duration-300 ${menuOpen ? "bg-[#00d4ff] -translate-y-[7px] -rotate-45" : "bg-[#8ba0c4]"}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden flex flex-col overflow-hidden transition-all duration-400 bg-[rgba(2,8,18,0.95)] ${
          menuOpen ? "max-h-96 py-4 border-t border-[rgba(0,212,255,0.08)]" : "max-h-0"
        }`}
      >
        <div className="px-6 flex flex-col gap-0">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className="text-[#8ba0c4] text-[15px] font-medium py-3 border-b border-[rgba(0,212,255,0.05)] no-underline hover:text-[#e8f0fe] transition-colors"
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
          <a
            href="#search"
            className="mt-4 py-3 text-sm font-bold font-['Space_Grotesk'] text-center rounded-[10px] bg-gradient-to-r from-[#00d4ff] to-[#0066ff] text-[#020812] no-underline"
            onClick={() => setMenuOpen(false)}
          >
            Plan Journey
          </a>
        </div>
      </div>
    </nav>
  );
}
