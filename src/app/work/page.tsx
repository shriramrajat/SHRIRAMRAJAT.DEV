"use client";
import Link from "next/link";
import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, useReducedMotion, MotionValue } from "framer-motion";


// ─── Constants ────────────────────────────────────────────────────────────────
const CARD_W = 520;   // px per card
const CARD_GAP = 28;  // px gap between cards
const RAIL_PAD = 80;  // px left padding on rail

const PROJECTS = [
  {
    id: "sentinelstack",
    num: "01",
    name: "SentinelStack",
    badge: "High Concurrency",
    badgeDot: true,
    badgeClass: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    dotClass: "bg-emerald-400 animate-pulse",
    numColor: "text-emerald-400/10",
    accentColor: "rgba(52,211,153,0.12)",
    borderColor: "#34d39933",
    linkColor: "text-emerald-400",
    href: "/work/sentinelstack",
    linkLabel: "Read Case Study",
    techStack: "Python, FastAPI, PostgreSQL, Redis, Uvicorn, Prometheus, Locust",
    focus: "System Hardening, Throughput",
    description: "A high-performance API gateway infrastructure project built with a gateway-first architecture. Integrates asynchronous request handling and logging, Redis-backed rate limiting, JWT authentication, Prometheus metrics monitoring, and Locust load testing.",
  },
  {
    id: "sentinelqueue",
    num: "02",
    name: "SentinelQueue",
    badge: "Distributed Queue",
    badgeDot: true,
    badgeClass: "text-teal-400 border-teal-500/30 bg-teal-500/10",
    dotClass: "bg-teal-400 animate-pulse",
    numColor: "text-teal-400/10",
    accentColor: "rgba(45,212,191,0.12)",
    borderColor: "#2dd4bf33",
    linkColor: "text-teal-400",
    href: "/work/sentinelqueue",
    linkLabel: "Read Case Study",
    techStack: "Python, FastAPI, PostgreSQL, Redis, Docker",
    focus: "Distributed Systems, Reliability",
    description: "A distributed background job processing system built with FastAPI, PostgreSQL, and Redis. Supports asynchronous job execution, delayed scheduling, retries, and dead-letter handling.",
  },
  {
    id: "configsentinel",
    num: "03",
    name: "ConfigSentinel",
    badge: "Network Security",
    badgeDot: true,
    badgeClass: "text-sky-400 border-sky-500/30 bg-sky-500/10",
    dotClass: "bg-sky-400 animate-pulse",
    numColor: "text-sky-400/10",
    accentColor: "rgba(56,189,248,0.12)",
    borderColor: "#38bdf833",
    linkColor: "text-sky-400",
    href: "/work/configsentinel",
    linkLabel: "Read Case Study",
    techStack: "Python, FastAPI, SQLite, React, TypeScript",
    focus: "Network Security, Configuration Compliance",
    description: "An AI-assisted network configuration security platform focused on multi-vendor configuration analysis, deterministic compliance checks, risk assessment, and configuration drift detection.",
  },
  {
    id: "repoready",
    num: "04",
    name: "RepoReady",
    badge: "Primary",
    badgeDot: false,
    badgeClass: "text-accent border-accent/30 bg-accent/10",
    dotClass: "",
    numColor: "text-accent/10",
    accentColor: "rgba(0,255,136,0.06)",
    borderColor: "#ffffff1a",
    linkColor: "text-accent",
    href: "/repoready",
    linkLabel: "View Live Platform",
    techStack: "Next.js, Tailwind, LLM API",
    focus: "Prompt Engineering, UX",
    description: "Translating your rough GitHub commits into hard-hitting resume points and verifiable engineering credibility scoring. No more underselling your commits.",
  },
  {
    id: "rajatbuilds",
    num: "05",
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
    num: "06",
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
    num: "07",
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
    num: "08",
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
    id: "cryptosentinel",
    num: "09",
    name: "CryptoSentinel",
    badge: "Cryptographic Discovery",
    badgeDot: false,
    badgeClass: "text-amber-400 border-amber-500/30 bg-amber-500/10",
    dotClass: "",
    numColor: "text-amber-400/10",
    accentColor: "rgba(251,191,36,0.06)",
    borderColor: "#ffffff1a",
    linkColor: "text-amber-400",
    href: "/work/cryptosentinel",
    linkLabel: "Read Case Study",
    techStack: "Python, FastAPI, React, TypeScript, cryptography, Pytest",
    focus: "AST & Regex Scanning, Tech Lead (Team)",
    description: "An enterprise cryptographic discovery and analysis tool (ECDAT) built for SIH 26164 with Rajat as Tech Lead alongside teammates Rohan (Scanner) and Matin (Validation). Scans codebases via Python AST and multi-language regexes to inventory algorithms and PEM/X.509 assets.",
  },
  {
    id: "resumeanalyzer",
    num: "10",
    name: "AI Resume Analyzer",
    badge: "AI / Resume Analysis",
    badgeDot: false,
    badgeClass: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    dotClass: "",
    numColor: "text-emerald-400/10",
    accentColor: "rgba(52,211,153,0.06)",
    borderColor: "#ffffff1a",
    linkColor: "text-emerald-400",
    href: "/work/resumeanalyzer",
    linkLabel: "Read Case Study",
    techStack: "Python, FastAPI, PostgreSQL, React, TypeScript",
    focus: "Deterministic Scoring, Ontology Matching, Explainable AI",
    description: "A hybrid resume analysis platform combining deterministic PDF parsing, ontology-based skill matching, and weighted scoring with LLM-generated explanations of the scoring results.",
  },
  {
    id: "jarvis",
    num: "11",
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

// ─── Curved Card ─────────────────────────────────────────────────────────────
interface CurvedCardProps {
  p: typeof PROJECTS[0];
  index: number;
  total: number;
  scrollYProgress: MotionValue<number>;
  viewW: number;
  reducedMotion: boolean | null;
}

function MobileProjectCard({ p }: { p: typeof PROJECTS[0] }) {
  return (
    <article
      className="relative w-full rounded-[20px] overflow-hidden p-5 sm:p-6 flex flex-col gap-4"
      style={{
        backgroundColor: "#0c0c0f",
        boxShadow: `inset 0 0 0 1px ${p.borderColor}, 0 0 28px ${p.accentColor}`,
      }}
    >
      <div className={`absolute top-3 right-4 font-mono font-bold text-6xl leading-none select-none pointer-events-none ${p.numColor}`}>
        {p.num}
      </div>

      <div className="relative z-10 flex flex-col gap-2.5 pr-12">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={`font-mono text-[10px] border px-2 py-0.5 rounded-full flex items-center gap-1.5 ${p.badgeClass}`}>
            {p.badgeDot && <span className={`w-1.5 h-1.5 rounded-full ${p.dotClass}`} />}
            {p.badge}
          </span>
        </div>
        <h2 className="font-mono text-2xl font-bold text-white leading-tight tracking-tight">
          {p.name}
        </h2>
      </div>

      <p className="relative z-10 text-slate-400 font-sans text-sm leading-relaxed">
        {p.description}
      </p>

      <div className="relative z-10 h-px bg-white/5" />

      <div className="relative z-10 grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
        <div className="flex flex-col gap-1">
          <span className="text-[9px] text-slate-600 font-mono uppercase tracking-widest">Tech Stack</span>
          <span className="text-xs text-white font-mono leading-relaxed">{p.techStack}</span>
        </div>
        <div className="flex flex-col gap-1">
          <span className="text-[9px] text-slate-600 font-mono uppercase tracking-widest">Focus</span>
          <span className="text-xs text-white font-mono leading-relaxed">{p.focus}</span>
        </div>
      </div>

      <Link
        href={p.href}
        className={`relative z-10 font-mono text-sm ${p.linkColor} inline-flex items-center gap-2 py-1.5 w-fit active:opacity-80 transition-opacity`}
      >
        {p.linkLabel} &rarr;
      </Link>
    </article>
  );
}

function CurvedCard({ p, index, total, scrollYProgress, viewW, reducedMotion }: CurvedCardProps) {
  // cameraX goes exactly far enough so the last card perfectly centers at the end
  const maxCameraX = (total - 1) * (CARD_W + CARD_GAP);
  const cameraX = useTransform(scrollYProgress, [0, 1], [0, maxCameraX]);
  
  // Set up the track so the first card is perfectly centered when cameraX is 0
  const cardAbsoluteCenter = viewW / 2 + index * (CARD_W + CARD_GAP);
  
  const screenCenterX = useTransform(cameraX, (cx) => cardAbsoluteCenter - cx);
  const offsetX = useTransform(screenCenterX, (scx) => scx - viewW / 2);
  
  const BEND_PX = 180; 
  const y = useTransform(offsetX, (ox) => {
    if (reducedMotion) return 0;
    const normalized = ox / (viewW / 2);
    return Math.pow(normalized, 2) * BEND_PX;
  });
  
  const rotateZ = useTransform(offsetX, (ox) => {
    if (reducedMotion) return 0;
    const normalized = ox / (viewW / 2);
    return normalized * 12; // Max 12 degrees tilt at edges
  });
  
  const left = useTransform(screenCenterX, (scx) => scx - CARD_W / 2);

  return (
    <motion.div
      className="absolute top-1/2 -translate-y-1/2 flex-shrink-0 rounded-[24px] group cursor-default p-[1px] overflow-hidden"
      style={{
        width: CARD_W,
        height: 520,
        boxShadow: `0 0 40px ${p.accentColor}`,
        left,
        y,
        rotateZ,
      }}
    >
      {/* Glitter Edge Animation */}
      <div 
        className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] opacity-30 group-hover:opacity-100 transition-opacity duration-500 ${reducedMotion ? "" : "animate-[spin_4s_linear_infinite]"}`}
        style={{
          background: `conic-gradient(from 0deg, transparent 70%, ${p.accentColor.replace(/0\.[0-9]+/, '1')} 100%)`
        }} 
      />

      {/* Inner Card content container */}
      <div 
        className="relative z-10 h-full w-full rounded-[24px] overflow-hidden flex flex-col p-8 sm:p-10"
        style={{
          backgroundColor: "#0c0c0f",
          boxShadow: `inset 0 0 0 1px ${p.borderColor}`,
        }}
      >
        {/* Subtle accent glow bg */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 60% 30%, ${p.accentColor} 0%, transparent 70%)` }}
        />

        {/* Large background number */}
        <div className={`absolute top-4 right-6 font-mono font-bold text-[110px] leading-none select-none pointer-events-none ${p.numColor} transition-all duration-500 group-hover:scale-105 group-hover:text-white/5`}>
          {p.num}
        </div>

        {/* Header */}
        <div className="relative z-10 flex flex-col gap-3 mb-6">
          <div className="flex items-center gap-3 flex-wrap">
            <span className={`font-mono text-[10px] border px-2 py-0.5 rounded-full flex items-center gap-1.5 ${p.badgeClass}`}>
              {p.badgeDot && <span className={`w-1.5 h-1.5 rounded-full ${p.dotClass}`} />}
              {p.badge}
            </span>
          </div>
          <h2 className="font-mono text-3xl font-bold text-white leading-tight tracking-tight">
            {p.name}
          </h2>
        </div>

        {/* Description */}
        <p className="text-slate-400 font-sans text-sm leading-relaxed flex-1">
          {p.description}
        </p>

        {/* Divider */}
        <div className="my-6 h-px bg-white/5" />

        {/* Tech + Focus */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] text-slate-600 font-mono uppercase tracking-widest">Tech Stack</span>
            <span className="text-xs text-white font-mono leading-relaxed">{p.techStack}</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[9px] text-slate-600 font-mono uppercase tracking-widest">Focus</span>
            <span className="text-xs text-white font-mono leading-relaxed">{p.focus}</span>
          </div>
        </div>

        {/* Link */}
        <Link
          href={p.href}
          className={`font-mono text-sm ${p.linkColor} flex items-center gap-2 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all w-fit`}
        >
          {p.linkLabel} &rarr;
        </Link>
      </div>
    </motion.div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function WorkDirectory() {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [viewW, setViewW] = useState(1280);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setViewW(window.innerWidth);
    const onResize = () => setViewW(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });
  
  // Current card index (1-based) derived from scroll progress
  const currentIdx = useTransform(
    scrollYProgress,
    [0, 1],
    [1, PROJECTS.length]
  );

  return (
    <main className="bg-[#0c0c0f] selection:bg-accent selection:text-black font-sans overflow-x-clip">
      {/* Grid bg */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.035]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* ── Nav ─────────────────────────────────────────────────────────────── */}
      <nav className="sticky top-0 z-50 w-full flex justify-between items-center px-4 sm:px-6 md:px-12 py-5 sm:py-7 border-b border-white/5 bg-[#0c0c0f]/95 backdrop-blur-md">
        <Link href="/" className="font-mono text-white/50 hover:text-white transition-colors text-xs sm:text-sm group flex items-center gap-2">
          <span className="group-hover:-translate-x-1 transition-transform duration-300">&larr;</span>
          Return to Root
        </Link>
        <span className="text-white/30 font-mono text-[11px] sm:text-xs uppercase tracking-widest">/work_directory</span>
      </nav>

      {/* ── Header (scrolls away) ────────────────────────────────────────────── */}
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-6 sm:pb-10 relative z-10">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.55 }}
          className="flex flex-col gap-3"
        >
          <h1 className="text-3xl min-[400px]:text-4xl sm:text-6xl font-mono font-bold text-white tracking-tighter">
            Architectured Systems.
          </h1>
          <p className="font-sans text-slate-400 text-sm sm:text-base max-w-xl leading-relaxed">
            Deep-dive engineering case studies — infrastructure, latency optimizations, and production-grade deployments.
            <span className="hidden md:inline text-white/30 ml-2 font-mono text-sm">↓ scroll to browse</span>
          </p>
        </motion.div>
      </div>

      {/* ── Mobile vertical project list (< 768px) ───────────────────────────── */}
      <div className="md:hidden flex flex-col gap-5 px-4 sm:px-6 pb-14 relative z-10">
        {PROJECTS.map((p) => (
          <MobileProjectCard key={p.id} p={p} />
        ))}
      </div>

      {/* ── Desktop/Tablet horizontal scroll section (>= 768px) ──────────────── */}
      {/*
        Wrapper height = 100vh (pinned viewport) + scaled horizontal travel distance
        so vertical scrolling drives the full horizontal track while pinned.
      */}
      <div
        ref={wrapperRef}
        style={{
          height: `calc(100vh + ${Math.round((PROJECTS.length - 1) * (CARD_W + CARD_GAP) * 0.75)}px)`,
        }}
        className="relative hidden md:block"
      >
        <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">

          {/* Card counter top-right (clears sticky nav) */}
          <div className="absolute top-24 right-8 z-20 flex items-center gap-2 font-mono text-xs text-white/30">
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
                  reducedMotion={prefersReducedMotion}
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
      <div className="hidden md:block h-24" />
    </main>
  );
}
