"use client";
import Link from "next/link";
import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, MotionValue } from "framer-motion";


// ─── Constants ────────────────────────────────────────────────────────────────
const CARD_W = 520;   // px per card
const CARD_GAP = 28;  // px gap between cards
const RAIL_PAD = 80;  // px left padding on rail

const PROJECTS = [
  {
    id: "repoready",
    num: "01",
    name: "RepoReady",
    badge: "Primary",
    badgeDot: true,
    badgeClass: "text-accent border-accent/30 bg-accent/10",
    dotClass: "bg-accent animate-pulse",
    numColor: "text-accent/10",
    accentColor: "rgba(0,255,136,0.12)",
    borderColor: "#00ff8833",
    linkColor: "text-accent",
    href: "/repoready",
    linkLabel: "View Live Platform",
    techStack: "Next.js, Tailwind, LLM API",
    focus: "Prompt Engineering, UX",
    description: "Translating your rough GitHub commits into hard-hitting resume points and verifiable engineering credibility scoring. No more underselling your commits.",
  },
  {
    id: "sentinelstack",
    num: "02",
    name: "SentinelStack",
    badge: "High Concurrency",
    badgeDot: false,
    badgeClass: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    dotClass: "",
    numColor: "text-emerald-400/10",
    accentColor: "rgba(52,211,153,0.06)",
    borderColor: "#ffffff1a",
    linkColor: "text-emerald-400",
    href: "/work/sentinelstack",
    linkLabel: "Read Case Study",
    techStack: "Node.js, Redis, Docker",
    focus: "System Hardening, Throughput",
    description: "A high-performance, production-grade API Gateway engineered to handle high concurrency testing. Features connection pooling to eliminate Redis bottlenecks and robust fail-safes during simulated infrastructure outages.",
  },
  {
    id: "rajatbuilds",
    num: "03",
    name: "Backend Playground",
    badge: "Performance Testing",
    badgeDot: false,
    badgeClass: "text-slate-400 border-slate-500/30 bg-slate-500/10",
    dotClass: "",
    numColor: "text-slate-400/10",
    accentColor: "rgba(148,163,184,0.04)",
    borderColor: "#ffffff1a",
    linkColor: "text-slate-300",
    href: "/work/rajatbuilds",
    linkLabel: "Read Case Study",
    techStack: "FastAPI, PostgreSQL, Next.js",
    focus: "Concurrency, Indexing",
    description: "A high-throughput backend architecture designed to blast APIs with concurrent requests. Case study tracking a real 98.5% latency reduction via indexing strategies on 100,000 row data sets.",
  },
  {
    id: "sentinelauth",
    num: "04",
    name: "SentinelAuth",
    badge: "Identity Service",
    badgeDot: false,
    badgeClass: "text-violet-400 border-violet-500/30 bg-violet-500/10",
    dotClass: "",
    numColor: "text-violet-400/10",
    accentColor: "rgba(139,92,246,0.06)",
    borderColor: "#ffffff1a",
    linkColor: "text-violet-400",
    href: "/work/sentinelauth",
    linkLabel: "Read Case Study",
    techStack: "Python, FastAPI, PostgreSQL, Docker",
    focus: "OAuth2, Session Lifecycles, Audit Logging",
    description: "A production-grade centralized authentication microservice. Built as a dedicated identity tier — decouples session management and authorization logic with visual administrative audits.",
  },
  {
    id: "sentinelrate",
    num: "05",
    name: "SentinelRate",
    badge: "Rate Limiter Middleware",
    badgeDot: false,
    badgeClass: "text-indigo-400 border-indigo-500/30 bg-indigo-500/10",
    dotClass: "",
    numColor: "text-indigo-400/10",
    accentColor: "rgba(99,102,241,0.06)",
    borderColor: "#ffffff1a",
    linkColor: "text-indigo-400",
    href: "/work/sentinelrate",
    linkLabel: "Read Case Study",
    techStack: "Python, FastAPI, Pytest",
    focus: "L7 Middleware, Token Bucket, GC Sweeper",
    description: "A high-performance L7 rate limiting middleware built into the FastAPI pipeline. Token Bucket engine with automatic lazy memory sweeps and dual-resolution IP/JWT tracking policies.",
  },
  {
    id: "apimonitor",
    num: "06",
    name: "API Monitor System",
    badge: "Observability Platform",
    badgeDot: false,
    badgeClass: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    dotClass: "",
    numColor: "text-amber-400/10",
    accentColor: "rgba(245,158,11,0.06)",
    borderColor: "#ffffff1a",
    linkColor: "text-amber-400",
    href: "/work/apimonitor",
    linkLabel: "Read Case Study",
    techStack: "Python, FastAPI, PostgreSQL, Chart.js",
    focus: "Async Event Loops, Cron Rollups, LLM Auditing",
    description: "A decoupled observability architecture capturing request latency and error distributions asynchronously. Pre-calculated aggregates, custom telemetry dashboards, and incident summarizations.",
  },
  {
    id: "jarvis",
    num: "07",
    name: "JARVIS OS",
    badge: "Active Build",
    badgeDot: true,
    badgeClass: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    dotClass: "bg-cyan-400 animate-pulse",
    numColor: "text-cyan-400/10",
    accentColor: "rgba(34,211,238,0.06)",
    borderColor: "#ffffff1a",
    linkColor: "text-cyan-400",
    href: "/work/jarvis",
    linkLabel: "Read Case Study",
    techStack: "Python, React, Electron, Gemini 2.0",
    focus: "Event Bus, Voice Recognition, System Automation",
    description: "A personal ambient AI operating system layer for local desktop automation. Orchestrates speech recognition, hotword detection, and an async event bus linked to Google Gemini 2.0.",
  },
];

// ─── Card Counter ────────────────────────────────────────────────────────────
function CardCounter({ scrollYProgress, total }: { scrollYProgress: MotionValue<number>; total: number }) {
  const [idx, setIdx] = useState(1);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setIdx(Math.min(total, Math.max(1, Math.round(v * (total - 1)) + 1)));
  });
  return (
    <span className="font-mono text-xs text-white/30">
      <span className="text-white/60 text-sm">{String(idx).padStart(2, "0")}</span>
      {" / "}
      {String(total).padStart(2, "0")}
    </span>
  );
}



// ─── Page ─────────────────────────────────────────────────────────────────────
export default function WorkDirectory() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [viewW, setViewW] = useState(1280);

  useEffect(() => {
    setViewW(window.innerWidth);
    const onResize = () => setViewW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const { scrollYProgress } = useScroll({ target: wrapperRef });
  
  // Current card index (1-based) derived from scroll progress
  const currentIdx = useTransform(
    scrollYProgress,
    [0, 1],
    [1, PROJECTS.length]
  );

  return (
    <main className="bg-[#0c0c0f] selection:bg-accent selection:text-black font-sans">
      {/* Grid bg */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.035]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* ── Nav ─────────────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 w-full flex justify-between items-center px-6 sm:px-12 py-7 border-b border-white/5 bg-[#0c0c0f]/95 backdrop-blur-md">
        <Link href="/" className="font-mono text-white/50 hover:text-white transition-colors text-sm group flex items-center gap-2">
          <span className="group-hover:-translate-x-1 transition-transform duration-300">&larr;</span>
          Return to Root
        </Link>
        <span className="text-white/30 font-mono text-xs uppercase tracking-widest">/work_directory</span>
      </nav>

      {/* ── Header (scrolls away) ────────────────────────────────────────────── */}
      <div className="w-full max-w-5xl mx-auto px-6 pt-14 pb-10 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-col gap-3"
        >
          <h1 className="text-5xl sm:text-6xl font-mono font-bold text-white tracking-tighter">
            Architectured Systems.
          </h1>
          <p className="font-sans text-slate-400 text-base max-w-xl">
            Deep-dive engineering case studies — infrastructure, latency optimizations, and production-grade deployments.
            <span className="text-white/30 ml-2 font-mono text-sm">↓ scroll to browse</span>
          </p>
        </motion.div>
      </div>

      {/* ── Horizontal scroll section ────────────────────────────────────────── */}
      {/*
        Wrapper height = (nCards - 1) × 100vh → each 100vh = one card transition.
        Inside: sticky panel stays fixed while the user scrolls.
        Card rail translates horizontally via useTransform on scrollYProgress.
      */}
      <div
        ref={wrapperRef}
        style={{ height: `${(PROJECTS.length - 1) * 100}vh` }}
        className="relative"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

          {/* Card counter top-right */}
          <div className="absolute top-6 right-8 z-20 flex items-center gap-2 font-mono text-xs text-white/30">
            <CardCounter scrollYProgress={scrollYProgress} total={PROJECTS.length} />
          </div>


          {/* ── Card rail ─────────────────────────────────────────────────── */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="w-full h-full relative pointer-events-auto" style={{ perspective: 1200 }}>
              {PROJECTS.map((p, i) => (
                <CurvedCard
                  key={p.id}
                  p={p}
                  index={i}
                  total={PROJECTS.length}
                  scrollYProgress={scrollYProgress}
                  viewW={viewW}
                />
              ))}
            </div>
          </div>

          {/* ── Bottom progress bar ──────────────────────────────────────── */}
          <div className="absolute bottom-8 left-0 right-0 px-8 sm:px-12 z-20 flex items-center gap-4">
            <div className="flex-1 h-px bg-white/5 relative overflow-hidden rounded-full">
              <motion.div
                className="absolute left-0 top-0 h-full bg-accent/40 rounded-full"
                style={{ scaleX: scrollYProgress, transformOrigin: "left" }}
              />
            </div>
            <span className="font-mono text-[10px] text-white/20 uppercase tracking-widest whitespace-nowrap">
              scroll to explore
            </span>
          </div>

        </div>
      </div>

      {/* ── Footer spacer ───────────────────────────────────────────────────── */}
      <div className="h-24" />
    </main>
  );
}
