"use client";
import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export interface GitHubProfileData {
  public_repos: number;
  followers: number;
  html_url: string;
}

export interface GitHubRepoData {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
}

interface PersonaContentProps {
  profile: GitHubProfileData | null;
  repos: GitHubRepoData[];
}

const ARSENAL = [
  {
    domain: "Languages",
    items: ["Python", "TypeScript", "SQL"],
  },
  {
    domain: "Backend & APIs",
    items: ["FastAPI", "Pydantic", "SQLAlchemy", "Alembic", "Uvicorn", "Starlette"],
  },
  {
    domain: "Databases & Queues",
    items: ["PostgreSQL", "Redis", "SQLite"],
  },
  {
    domain: "Infrastructure & DevOps",
    items: ["Docker", "Docker Compose", "Linux", "GitHub Actions"],
  },
  {
    domain: "Monitoring, Testing & Observability",
    items: ["Prometheus", "Grafana", "Locust", "Pytest"],
  },
  {
    domain: "Frontend & Supporting Tools",
    items: ["React", "Next.js", "Tailwind CSS", "Vite", "Framer Motion", "Chart.js"],
  },
];

const PHILOSOPHY = [
  {
    id: "01",
    title: "Deterministic Core, Bounded AI",
    body: "Critical application decisions should remain predictable and testable. AI should support controlled workflows rather than become an unrestricted source of truth.",
  },
  {
    id: "02",
    title: "Durable State First",
    body: "Important application state should have a reliable source of truth. Persistence and consistency matter more than superficial convenience.",
  },
  {
    id: "03",
    title: "Measure Before Optimizing",
    body: "Performance improvements should be supported by measurements, reproducible tests, and an understanding of the actual bottleneck.",
  },
  {
    id: "04",
    title: "Honest Trade-offs",
    body: "Every architecture involves trade-offs. Good engineering means understanding them, documenting them, and choosing deliberately.",
  },
];

export default function PersonaContent({ profile, repos }: PersonaContentProps) {
  const prefersReducedMotion = useReducedMotion();

  const fadeUp = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: prefersReducedMotion ? 0 : 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <main className="min-h-screen bg-[#0c0c0f] selection:bg-accent selection:text-black overflow-x-clip font-sans pb-24">
      {/* Subtle Background Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* Navigation */}
      <nav className="w-full flex justify-between items-center px-4 sm:px-6 md:px-12 py-5 sm:py-6 border-b border-white/5 relative z-20 backdrop-blur-md bg-black/70 sticky top-0">
        <Link
          href="/"
          className="font-mono text-white/60 hover:text-white transition-colors text-xs sm:text-sm flex items-center gap-2 group"
        >
          <span className="group-hover:-translate-x-1 transition-transform duration-300">&larr;</span> Return Home
        </Link>
        <span className="text-accent font-mono text-[10px] sm:text-xs uppercase tracking-widest border border-accent/20 bg-accent/10 px-3 py-1 rounded-full">
          About // Rajat Shriram
        </span>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-8 py-14 sm:py-20 relative z-10 flex flex-col gap-20 sm:gap-24">
        {/* 1. Professional Introduction */}
        <motion.section
          initial={prefersReducedMotion ? false : "hidden"}
          animate="visible"
          variants={fadeUp}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
        >
          <div className="lg:col-span-8 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 bg-accent rounded-full animate-pulse shadow-[0_0_8px_#00ff88]" />
              <span className="font-mono text-accent text-xs sm:text-sm tracking-widest uppercase">
                About The Engineer
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-mono font-bold text-white tracking-tighter leading-[1.1]">
              Building systems that are designed to work reliably.
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed mt-2">
              I&apos;m <strong className="text-white font-semibold">Rajat Shriram</strong>, a Backend &amp; Systems Engineer focused on building reliable backend infrastructure, API-driven applications, and systems that handle data, workloads, and operational complexity.
            </p>

            <p className="text-base text-slate-400 leading-relaxed">
              My work revolves around Python, FastAPI, PostgreSQL, Redis, and infrastructure tooling. I enjoy understanding what happens beneath an API endpoint — how requests are processed, how data moves, how failures are handled, and how systems can be made more predictable.
            </p>

            {/* Education Strip */}
            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 border border-white/10 bg-white/[0.02] rounded-xl p-4 sm:p-5">
              <div>
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">Education</span>
                <span className="text-sm text-white font-medium">B.Tech — Electronics &amp; Telecommunication Engineering</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">Institution</span>
                <span className="text-sm text-slate-300">Dhole Patil College of Engineering (DPCOE), Kharadi, Pune</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">Academic Status</span>
                <span className="text-sm text-slate-300 font-mono">7th Semester</span>
              </div>
              <div>
                <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest block">Expected Graduation</span>
                <span className="text-sm text-accent font-mono">2028</span>
              </div>
            </div>
          </div>

          {/* Original Abstract System-Topology Illustration */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-[280px] aspect-square rounded-2xl border border-white/10 bg-[#08080a] p-6 flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-500">
                <span>NODE // PUNE_IST</span>
                <span className="text-accent">SYS.ACTIVE</span>
              </div>
              <svg
                viewBox="0 0 200 160"
                className="w-full h-auto my-2"
                role="img"
                aria-label="Abstract systems architecture illustration"
              >
                <defs>
                  <linearGradient id="accentLine" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00ff88" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#00ff88" stopOpacity="0.15" />
                  </linearGradient>
                </defs>
                {/* Structural grid lines */}
                <line x1="20" y1="80" x2="180" y2="80" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                <line x1="100" y1="15" x2="100" y2="145" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                {/* Topology edges */}
                <path d="M 40 45 L 100 80 L 160 45" fill="none" stroke="url(#accentLine)" strokeWidth="1.5" />
                <path d="M 40 115 L 100 80 L 160 115" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.2" strokeDasharray="3 3" />
                {/* Outer nodes */}
                <circle cx="40" cy="45" r="7" fill="#0c0c0f" stroke="#00ff88" strokeWidth="1.5" />
                <circle cx="160" cy="45" r="7" fill="#0c0c0f" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                <circle cx="40" cy="115" r="7" fill="#0c0c0f" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
                <circle cx="160" cy="115" r="7" fill="#0c0c0f" stroke="#00ff88" strokeWidth="1.5" />
                {/* Core node */}
                <circle cx="100" cy="80" r="22" fill="rgba(0,255,136,0.06)" stroke="#00ff88" strokeWidth="1.5" />
                <circle cx="100" cy="80" r="6" fill="#00ff88" />
              </svg>
              <div className="flex items-center justify-between font-mono text-[10px] text-slate-400 border-t border-white/5 pt-3">
                <span>API · QUEUES · DB</span>
                <span className="text-slate-600">v1</span>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 2. Engineering Journey */}
        <motion.section
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="border-t border-white/5 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-4">
            <span className="font-mono text-accent text-xs uppercase tracking-widest">01 // Narrative</span>
            <h2 className="font-mono text-2xl sm:text-3xl text-white mt-2">Engineering Journey</h2>
          </div>
          <div className="lg:col-span-8 flex flex-col gap-4 text-slate-300 text-base leading-relaxed">
            <p>
              My engineering journey has been shaped by building and understanding systems rather than simply learning frameworks.
            </p>
            <p>
              I started by exploring backend development, APIs, databases, and application architecture. As I built more projects, my attention shifted toward the problems underneath those applications: query performance, authentication, rate limiting, background processing, reliability, and observability.
            </p>
            <p>
              That progression led to projects such as <Link href="/work/sentinelauth" className="text-white underline decoration-white/20 hover:decoration-accent transition-colors">SentinelAuth</Link>, <Link href="/work/sentinelrate" className="text-white underline decoration-white/20 hover:decoration-accent transition-colors">SentinelRate</Link>, <Link href="/work/sentinelstack" className="text-white underline decoration-white/20 hover:decoration-accent transition-colors">SentinelStack</Link>, and <Link href="/work/sentinelqueue" className="text-white underline decoration-white/20 hover:decoration-accent transition-colors">SentinelQueue</Link>, where I explored increasingly complex backend and infrastructure problems.
            </p>
            <p className="text-slate-400">
              More recently, my work has expanded into deterministic security and compliance tooling, cryptographic discovery, and AI-assisted applications. Each project has been an opportunity to understand a specific engineering problem and implement a practical solution.
            </p>
          </div>
        </motion.section>

        {/* 3. Engineering Philosophy */}
        <motion.section
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="border-t border-white/5 pt-12 flex flex-col gap-8"
        >
          <div>
            <span className="font-mono text-accent text-xs uppercase tracking-widest">02 // Principles</span>
            <h2 className="font-mono text-2xl sm:text-3xl text-white mt-2">Engineering Philosophy</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PHILOSOPHY.map((item) => (
              <div
                key={item.id}
                className="border border-white/10 bg-black/40 rounded-xl p-6 flex flex-col gap-3"
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-accent">{item.id}</span>
                  <h3 className="font-mono text-lg text-white">{item.title}</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 4. Technical Arsenal */}
        <motion.section
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="border-t border-white/5 pt-12 flex flex-col gap-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="font-mono text-accent text-xs uppercase tracking-widest">03 // Stack</span>
              <h2 className="font-mono text-2xl sm:text-3xl text-white mt-2">Technical Arsenal</h2>
            </div>
            <p className="font-mono text-xs text-slate-500">
              Grouped by repository evidence, not claims of uniform mastery.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ARSENAL.map((group) => (
              <div
                key={group.domain}
                className="border border-white/10 bg-white/[0.02] rounded-xl p-5 flex flex-col gap-3"
              >
                <h3 className="font-mono text-sm text-white border-b border-white/5 pb-2">
                  {group.domain}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs text-slate-300 bg-black/50 border border-white/10 px-2.5 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 5. Engineering Interests & Currently Exploring */}
        <motion.section
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="border-t border-white/5 pt-12 grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="border border-white/10 bg-black/40 rounded-xl p-6 sm:p-8 flex flex-col gap-4">
            <span className="font-mono text-accent text-xs uppercase tracking-widest">04 // Focus Areas</span>
            <h2 className="font-mono text-2xl text-white">Engineering Interests</h2>
            <ul className="space-y-2.5 text-slate-300 text-sm leading-relaxed">
              <li>• Backend infrastructure and API architecture</li>
              <li>• Distributed systems and background job processing</li>
              <li>• Reliability, observability, and performance</li>
              <li>• Security engineering and compliance automation</li>
              <li>• Practical AI integration into software systems</li>
            </ul>
          </div>

          <div className="border border-white/10 bg-black/40 rounded-xl p-6 sm:p-8 flex flex-col gap-4">
            <span className="font-mono text-accent text-xs uppercase tracking-widest">05 // Active Study</span>
            <h2 className="font-mono text-2xl text-white">Currently Exploring</h2>
            <ul className="space-y-2.5 text-slate-300 text-sm leading-relaxed">
              <li>• Distributed systems and system design</li>
              <li>• Security and cryptographic discovery</li>
              <li>• Reliable AI-assisted engineering workflows</li>
            </ul>
          </div>
        </motion.section>

        {/* 6. Selected Milestones */}
        <motion.section
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="border-t border-white/5 pt-12 flex flex-col gap-8"
        >
          <div>
            <span className="font-mono text-accent text-xs uppercase tracking-widest">06 // Milestones</span>
            <h2 className="font-mono text-2xl sm:text-3xl text-white mt-2">Selected Milestones</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="border border-white/10 bg-black/40 rounded-xl p-6 flex flex-col gap-3">
              <span className="font-mono text-xs text-accent">SIH 2026 · PS 26155</span>
              <h3 className="font-mono text-lg text-white">Team Leader — ConfigSentinel</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Owner of the ConfigSentinel project, with documented work on multi-vendor parsing, deterministic compliance, risk and drift engines, and application integration.
              </p>
            </div>

            <div className="border border-white/10 bg-black/40 rounded-xl p-6 flex flex-col gap-3">
              <span className="font-mono text-xs text-accent">SIH 2026 · PS 26164</span>
              <h3 className="font-mono text-lg text-white">Tech Lead — CryptoSentinel</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Responsible for technical integration and work across API, inventory/drift, post-quantum cryptography-related components, and the React interface, alongside teammates owning the core scanner and validation.
              </p>
            </div>

            <div className="border border-white/10 bg-black/40 rounded-xl p-6 flex flex-col gap-3">
              <span className="font-mono text-xs text-accent">Independent Systems</span>
              <h3 className="font-mono text-lg text-white">Deployed &amp; Open Source Work</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                Built and deployed projects including RepoReady and RajatBuilds, alongside backend and infrastructure-focused systems across API gateways, queues, and observability.
              </p>
            </div>
          </div>
        </motion.section>

        {/* 7. Beyond Code */}
        <motion.section
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="border-t border-white/5 pt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="border border-white/10 bg-white/[0.02] rounded-xl p-6 flex flex-col gap-3">
            <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">Beyond Code // 01</span>
            <h3 className="font-mono text-xl text-white">Fitness &amp; Discipline</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Outside engineering, I value fitness and consistent personal improvement. I also build software around practical interests, including a{" "}
              <a
                href="https://github.com/shriramrajat/FITNESS"
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-200 underline decoration-white/20 hover:decoration-accent transition-colors"
              >
                personal fitness and nutrition tracking project
              </a>.
            </p>
          </div>

          <div className="border border-white/10 bg-white/[0.02] rounded-xl p-6 flex flex-col gap-3">
            <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">Beyond Code // 02</span>
            <h3 className="font-mono text-xl text-white">Independent Building</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              I enjoy taking ideas from an initial problem to a working product, experimenting with interfaces, and learning through the process of building and shipping software.
            </p>
          </div>
        </motion.section>

        {/* 8. GitHub Activity (Public Server-Cached Snapshot) */}
        <motion.section
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="border-t border-white/5 pt-12 flex flex-col gap-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="font-mono text-accent text-xs uppercase tracking-widest">07 // Open Source</span>
              <h2 className="font-mono text-2xl sm:text-3xl text-white mt-2">Public Engineering Activity</h2>
            </div>
            {profile && (
              <div className="flex items-center gap-4 font-mono text-xs text-slate-300">
                <span className="border border-white/10 bg-black/40 px-3 py-1.5 rounded">
                  Public Repos: <strong className="text-accent">{profile.public_repos}</strong>
                </span>
                <span className="border border-white/10 bg-black/40 px-3 py-1.5 rounded">
                  Followers: <strong className="text-white">{profile.followers}</strong>
                </span>
              </div>
            )}
          </div>

          {repos.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.map((repo) => (
                <a
                  key={repo.name}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/10 bg-black/40 hover:border-accent/40 rounded-xl p-5 flex flex-col gap-2 transition-colors group"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-white group-hover:text-accent transition-colors truncate">
                      {repo.name}
                    </span>
                    {repo.language && (
                      <span className="font-mono text-[10px] text-slate-400 border border-white/10 px-2 py-0.5 rounded shrink-0">
                        {repo.language}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                    {repo.description || "Public repository on GitHub."}
                  </p>
                </a>
              ))}
            </div>
          ) : (
            <div className="border border-white/10 bg-black/40 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <p className="text-sm text-slate-400">
                Public GitHub repository feed is temporarily unavailable. Browse all repositories directly on GitHub.
              </p>
              <a
                href="https://github.com/shriramrajat"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-accent hover:underline shrink-0"
              >
                github.com/shriramrajat ↗
              </a>
            </div>
          )}
        </motion.section>

        {/* 9. Resume & Professional Opportunities */}
        <motion.section
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          className="border-t border-white/5 pt-12 grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          <div className="border border-white/10 bg-black/40 rounded-xl p-6 sm:p-8 flex flex-col justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-accent text-xs uppercase tracking-widest">Resume</span>
              <h2 className="font-mono text-2xl text-white">Available on Request</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                My resume is available on request. For a copy, get in touch through the Connect page.
              </p>
            </div>
            <Link
              href="/connect"
              className="font-mono text-xs text-accent hover:underline inline-flex items-center gap-1.5 w-fit"
            >
              Request via Connect &rarr;
            </Link>
          </div>

          <div className="border border-accent/20 bg-accent/[0.03] rounded-xl p-6 sm:p-8 flex flex-col gap-3">
            <span className="font-mono text-accent text-xs uppercase tracking-widest">Opportunities</span>
            <h2 className="font-mono text-2xl text-white">What I&apos;m Looking For</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              I&apos;m interested in full-time placement opportunities in <strong className="text-white">Backend Engineering</strong>, <strong className="text-white">Systems Engineering</strong>, and <strong className="text-white">Infrastructure Engineering</strong>.
            </p>
            <p className="text-slate-400 text-sm leading-relaxed">
              I want to work on real engineering problems, contribute to reliable software systems, and continue developing my understanding of production-grade backend infrastructure.
            </p>
          </div>
        </motion.section>

        {/* 10. Closing — Let's Connect */}
        <motion.section
          initial={prefersReducedMotion ? false : "hidden"}
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          className="border-t border-white/10 pt-14 flex flex-col items-start sm:items-center sm:text-center gap-5"
        >
          <h2 className="font-mono text-3xl sm:text-4xl text-white">Let&apos;s Connect</h2>
          <p className="text-slate-400 text-base max-w-xl leading-relaxed">
            Good engineering starts with asking better questions and continues through building, testing, and improving. If you&apos;re working on backend infrastructure, developer tools, or systems engineering, I&apos;d be glad to connect.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/connect"
              className="bg-accent text-[#08080a] font-mono font-bold px-5 py-2.5 rounded text-sm hover:brightness-110 transition-all"
            >
              Connect &rarr;
            </Link>
            <Link
              href="/work"
              className="border border-white/15 bg-white/[0.03] text-white font-mono text-sm px-5 py-2.5 rounded hover:border-white/30 transition-all"
            >
              Explore Work
            </Link>
            <a
              href="https://github.com/shriramrajat"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/10 text-slate-300 font-mono text-sm px-5 py-2.5 rounded hover:text-white hover:border-white/25 transition-all"
            >
              GitHub ↗
            </a>
            <a
              href="https://linkedin.com/in/shriramrajat"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/10 text-slate-300 font-mono text-sm px-5 py-2.5 rounded hover:text-white hover:border-white/25 transition-all"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
