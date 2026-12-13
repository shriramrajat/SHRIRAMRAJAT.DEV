"use client";
import Link from "next/link";
import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import CursorGrid from "@/components/CursorGrid";

export default function Home() {
  const prefersReducedMotion = useReducedMotion();
  return (
    <main className="min-h-screen relative bg-[#0c0c0f] selection:bg-accent selection:text-black overflow-x-hidden font-sans">
      {/* Full Page Interactive Grid Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <CursorGrid
          cellSize={60}
          color="#00ff88"
          radius={140}
          falloff="smooth"
          holdTime={400}
          fadeDuration={800}
          lineWidth={1}
          maxOpacity={0.8}
          fillOpacity={0.05}
          gridOpacity={0.05}
          cellRadius={0}
          clickPulse={true}
          pulseSpeed={800}
        />
        {/* Subtle vignette/gradient to keep text readable */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0c0c0f_100%)] opacity-80 z-10"></div>
      </div>

      <div className="relative z-10 w-full flex min-h-screen">
        <div className="w-full md:w-[65%] lg:w-[65%] flex flex-col justify-center px-6 sm:px-12 md:pl-20 lg:pl-[12%] md:pr-12 py-16 sm:py-24">
          <div className="flex flex-col gap-12 sm:gap-16 w-full max-w-3xl">
            
            {/* Hero Section */}
            <motion.section 
              initial={prefersReducedMotion ? false : "hidden"}
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: prefersReducedMotion ? 0 : 0.15, delayChildren: prefersReducedMotion ? 0 : 0.05 }
                }
              }}
              className="flex flex-col gap-4"
            >
              <motion.div 
                variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                className="flex items-start sm:items-center gap-3 mb-1"
              >
                <div className="h-2 w-2 rounded-full bg-accent animate-pulse shadow-[0_0_8px_#00ff88] shrink-0 mt-1.5 sm:mt-0"></div>
                <p className="text-accent font-mono text-xs sm:text-sm tracking-wider sm:tracking-widest uppercase opacity-90 leading-relaxed">
                  BACKEND &amp; SYSTEMS ENGINEER // PUNE, INDIA
                </p>
              </motion.div>
              
              <div className="overflow-hidden pb-1">
                <motion.h1 
                  variants={{
                    hidden: { y: "100%", opacity: 0 },
                    visible: { y: "0%", opacity: 1 }
                  }}
                  transition={{ type: "spring", damping: 16, stiffness: 110 }}
                  className="text-4xl min-[400px]:text-5xl sm:text-6xl lg:text-7xl font-mono font-bold tracking-tighter text-white"
                >
                  Rajat Shriram.
                </motion.h1>
              </div>

              <motion.h2 
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="text-lg sm:text-2xl text-slate-200 font-sans mt-1 font-medium leading-snug"
              >
                I build backend infrastructure and reliable distributed systems.
              </motion.h2>

              <motion.p
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="text-sm sm:text-base text-slate-400 font-sans leading-relaxed max-w-2xl"
              >
                Focused on API gateways, distributed job processing, and security tooling using Python, FastAPI, PostgreSQL, and Redis.
              </motion.p>

              <motion.div
                variants={{
                  hidden: { opacity: 0, y: 12 },
                  visible: { opacity: 1, y: 0 }
                }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="flex flex-wrap items-center gap-3 pt-3"
              >
                <Link
                  href="/work"
                  className="bg-accent text-[#08080a] font-mono font-bold px-5 py-2.5 rounded text-sm hover:brightness-110 transition-all shadow-[0_0_15px_rgba(0,255,136,0.25)]"
                >
                  Explore Work &rarr;
                </Link>
                <a
                  href="https://github.com/shriramrajat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-white/15 bg-white/[0.03] text-white font-mono text-sm px-5 py-2.5 rounded hover:border-white/30 hover:bg-white/[0.06] transition-all"
                >
                  GitHub ↗
                </a>
                <Link
                  href="/connect"
                  className="border border-white/10 text-slate-300 font-mono text-sm px-5 py-2.5 rounded hover:text-white hover:border-white/25 transition-all"
                >
                  Contact
                </Link>
              </motion.div>
            </motion.section>

            {/* Featured Work Spotlight */}
            <motion.section 
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.8, delay: prefersReducedMotion ? 0 : 0.3, ease: "easeOut" }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-b border-white/10 pb-4">
                <h3 className="font-mono text-xl text-white">Featured Product</h3>
                <Link
                  href="/work"
                  className="font-mono text-xs text-slate-400 hover:text-accent transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <span>View All Projects</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>

              <Link href="/repoready">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative overflow-hidden rounded-xl border border-white/10 bg-black/40 backdrop-blur-sm p-6 sm:p-8 transition-colors duration-500 hover:border-accent/40 hover:bg-black/60 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-accent/0 via-accent/5 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl"></div>
                  
                  <div className="relative z-10 flex flex-col gap-4">
                    <h4 className="font-mono text-2xl sm:text-3xl text-white group-hover:text-accent transition-colors duration-300">
                      RepoReady
                    </h4>
                    <p className="font-sans text-slate-400 text-base sm:text-lg leading-relaxed">
                      Converts your entire undocumented GitHub repository into a verifiable engineering score (0-100) and recruiter-grade resume syntax.
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {["FastAPI", "PostgreSQL", "React", "TypeScript"].map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-2 mt-2 text-accent font-mono text-sm opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
                      <span>View Full Product</span>
                      <span>&rarr;</span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            </motion.section>

            {/* Directory Navigation */}
            <motion.section 
              initial={prefersReducedMotion ? false : "hidden"}
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: { staggerChildren: prefersReducedMotion ? 0 : 0.1, delayChildren: prefersReducedMotion ? 0 : 0.5 }
                }
              }}
              className="flex flex-col gap-6 pt-2"
            >
              <div className="flex items-center gap-4 mb-2">
                <h3 className="font-mono text-lg text-slate-500">Directory</h3>
                <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent"></div>
              </div>
              <nav className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { path: "/work", number: "01", label: "Case Studies" },
                  { path: "/blog", number: "02", label: "Writing" },
                  { path: "/persona", number: "03", label: "System Identity" },
                  { path: "/connect", number: "04", label: "Connect" }
                ].map((link) => (
                  <Link key={link.path} href={link.path}>
                    <motion.div 
                      variants={{
                        hidden: { y: 20, opacity: 0 },
                        visible: { y: 0, opacity: 1 }
                      }}
                      whileHover={{ y: -5, borderColor: "rgba(255,255,255,0.2)", backgroundColor: "rgba(0,0,0,0.6)" }}
                      className="group h-full flex flex-col gap-2 p-5 rounded-lg border border-white/5 bg-black/40 backdrop-blur-sm transition-colors duration-300 relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/0 to-transparent group-hover:via-accent/50 transition-all duration-500"></div>
                      <div className="flex justify-between items-center w-full">
                        <span className="font-mono text-sm text-slate-300 group-hover:text-white transition-colors">{link.path}</span>
                        <span className="font-mono text-[10px] sm:text-xs text-slate-600 group-hover:text-accent transition-colors">{link.number}</span>
                      </div>
                      <span className="font-sans text-xs text-slate-500 mt-2">{link.label}</span>
                    </motion.div>
                  </Link>
                ))}
              </nav>
            </motion.section>

          </div>
        </div>
      </div>
    </main>
  );
}

