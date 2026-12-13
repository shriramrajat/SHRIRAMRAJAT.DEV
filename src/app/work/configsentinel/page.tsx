"use client";
import Link from "next/link";
import React from "react";
import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function ConfigSentinelCaseStudy() {
  return (
    <main className="min-h-screen bg-[#0c0c0f] selection:bg-sky-400 selection:text-black overflow-hidden font-sans pb-32">
      {/* Subtle Background Grid */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full flex justify-between items-center px-6 sm:px-12 py-6 border-b border-white/5 relative z-20 backdrop-blur-md bg-black/70 sticky top-0"
      >
        <Link href="/work" className="font-mono text-white/50 hover:text-white transition-colors text-sm group flex items-center gap-2">
          <span className="group-hover:-translate-x-1 transition-transform duration-300">&larr;</span> Back to Directory
        </Link>
        <span className="text-sky-400 font-mono text-xs uppercase tracking-widest border border-sky-500/20 bg-sky-500/10 px-3 py-1 rounded-full hidden sm:block">
          Network Configuration Security
        </span>
      </motion.nav>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
        className="w-full max-w-6xl mx-auto px-6 sm:px-12 py-16 sm:py-24 relative z-10 flex flex-col gap-24"
      >
        {/* 1. Hero Section */}
        <motion.header
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.1, delayChildren: 0.1 }
            }
          }}
          className="flex flex-col gap-6 max-w-4xl"
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
            className="flex gap-3 items-center"
          >
            <div className="w-2 h-2 bg-sky-400 rounded-full animate-pulse shadow-[0_0_10px_#38bdf8]" />
            <span className="font-mono text-sky-400 text-sm tracking-widest uppercase">System Specs // Network Security &amp; Compliance</span>
          </motion.div>

          <div className="overflow-hidden flex flex-wrap">
            {"ConfigSentinel.".split("").map((char, index) => (
              <motion.h1
                key={index}
                variants={{
                  hidden: { y: "150%", opacity: 0, rotate: 10 },
                  visible: { y: "0%", opacity: 1, rotate: 0 }
                }}
                transition={{ type: "spring", damping: 15, stiffness: 100 }}
                className="text-5xl sm:text-7xl lg:text-8xl font-mono font-bold text-white tracking-tighter inline-block"
              >
                {char}
              </motion.h1>
            ))}
          </div>

          <motion.p
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.02, delayChildren: 0.8 }
              }
            }}
            className="text-xl sm:text-2xl text-slate-300 font-medium leading-relaxed mt-2 inline-flex flex-wrap gap-x-[0.3em]"
          >
            {"An AI-assisted network configuration security and compliance platform that normalizes multi-vendor CLI configs into a deterministic rule, risk, and drift analysis pipeline.".split(" ").map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 10, filter: "blur(4px)" },
                  visible: { opacity: 1, y: 0, filter: "blur(0px)" }
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            ))}
          </motion.p>

          <div className="flex flex-wrap gap-2 pt-2">
            {["Python", "FastAPI", "SQLite", "React", "TypeScript", "Pytest"].map((tech) => (
              <span
                key={tech}
                className="font-mono text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.header>

        {/* 2. Problem Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-white/[0.02] border border-white/5 p-8 sm:p-12 rounded-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-1 h-full bg-sky-400" />
          <div className="md:col-span-3 mb-2">
            <h2 className="font-mono text-white text-2xl">The Problem</h2>
            <p className="font-sans text-slate-400 mt-3 text-lg leading-relaxed max-w-4xl">
              Network environments mix syntax across vendors—flat IOS directives, brace-delimited JunOS hierarchies, PAN-OS XML or set commands, and FortiOS config blocks. Auditing these manually for insecure services, missing encryption, or configuration drift is error-prone, while handing raw compliance decisions to an LLM introduces non-determinism and secret exposure risks.
            </p>
          </div>
          {[
            { id: "01", text: "Normalize five vendor config formats into one vendor-neutral data model." },
            { id: "02", text: "Keep compliance PASS/FAIL verdicts and risk scores 100% deterministic." },
            { id: "03", text: "Redact credentials before any unknown directive reaches an external LLM." }
          ].map((rule) => (
            <motion.div
              whileHover={{ y: -4 }}
              key={rule.id}
              className="flex flex-col gap-3 p-6 bg-black/40 border border-white/5 rounded-xl"
            >
              <span className="font-mono text-sky-400 text-lg">{rule.id}</span>
              <p className="text-slate-200 font-medium leading-relaxed">{rule.text}</p>
            </motion.div>
          ))}
        </motion.section>

        {/* 3. Architecture Section */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex flex-col gap-10"
        >
          <div className="flex flex-col gap-2">
            <span className="text-sky-400 font-mono text-xs tracking-widest uppercase">Processing Pipeline</span>
            <h2 className="text-3xl sm:text-4xl font-mono text-white">Architecture Flow</h2>
          </div>

          <div className="w-full bg-[#070709] border border-white/10 rounded-2xl p-6 sm:p-10 relative overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-sky-400 uppercase tracking-widest">01 // Ingestion</span>
                <h3 className="font-mono text-white text-base font-bold">Vendor Detector</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  <code className="text-slate-200">detect_vendor</code> scans raw lines for Cisco, Juniper, Arista, PAN-OS, or FortiOS markers.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-sky-500/30 bg-sky-500/5 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-sky-400 uppercase tracking-widest">02 // Normalization</span>
                <h3 className="font-mono text-white text-base font-bold">NormalizedConfig</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Vendor parsers convert raw text into <code className="text-slate-200">ConfigItem</code> and <code className="text-slate-200">ConfigSection</code> records with line numbers.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-sky-400 uppercase tracking-widest">03 // Compliance</span>
                <h3 className="font-mono text-white text-base font-bold">Rule Engine</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  <code className="text-slate-200">audit()</code> evaluates <code className="text-slate-200">ComplianceRule</code> checks in isolation, returning verdicts and line evidence.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-sky-400 uppercase tracking-widest">04 // Scoring &amp; Drift</span>
                <h3 className="font-mono text-white text-base font-bold">Risk &amp; Drift</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  <code className="text-slate-200">compute_risk</code> scores failures; <code className="text-slate-200">drift.engine</code> hashes configs and tracks posture deltas.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-sky-400 uppercase tracking-widest">05 // Advisory</span>
                <h3 className="font-mono text-white text-base font-bold">AI Mapping &amp; UI</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  <code className="text-slate-200">redact_secrets</code> sanitizes unknown syntax before LLM mapping proposals; React UI surfaces findings and reports.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 4. Core Engineering */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col gap-10"
        >
          <div className="flex flex-col gap-2">
            <span className="text-sky-400 font-mono text-xs tracking-widest uppercase">Verified Modules</span>
            <h2 className="text-3xl sm:text-4xl font-mono text-white">Core Engineering</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-mono text-white">Multi-Vendor Configuration Parsing</h3>
                <span className="text-sky-400 text-xs font-mono mt-1 block">src/ingestion/ &amp; src/parsers/</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                Dedicated parsers handle Cisco IOS/IOS-XE, Juniper JunOS, Arista EOS, Fortinet FortiOS, and Palo Alto PAN-OS. Each parser emits a <code className="text-slate-200">NormalizedConfig</code> containing <code className="text-slate-200">ConfigItem</code> entries with <code className="text-slate-200">key</code>, <code className="text-slate-200">value</code>, <code className="text-slate-200">raw_line</code>, block <code className="text-slate-200">path</code>, and <code className="text-slate-200">line_number</code>.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-mono text-white">Deterministic Compliance Engine</h3>
                <span className="text-sky-400 text-xs font-mono mt-1 block">src/compliance/engine.py &amp; rules/</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                The <code className="text-slate-200">audit()</code> runner evaluates rules for SSH version, Telnet, VTY timeouts, password encryption, AAA, HTTP management, syslog, NTP, SNMP, banners, and timezone. Each rule runs inside an exception boundary—a failing rule returns <code className="text-slate-200">NEEDS_REVIEW</code> with traceback evidence without aborting the audit.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-mono text-white">Deterministic Risk Scoring</h3>
                <span className="text-sky-400 text-xs font-mono mt-1 block">src/risk/engine.py</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                <code className="text-slate-200">compute_risk()</code> scores only <code className="text-slate-200">FAIL</code> findings using <code className="text-slate-200">severity_base * confidence_factor</code> (with deterministic rules weighted at <code className="text-slate-200">1.0</code>) and maps scores to <code className="text-slate-200">CRITICAL</code> (&ge;0.85), <code className="text-slate-200">HIGH</code> (&ge;0.65), <code className="text-slate-200">MEDIUM</code> (&ge;0.40), <code className="text-slate-200">LOW</code> (&ge;0.15), or <code className="text-slate-200">INFO</code>.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-mono text-white">Fingerprinting &amp; Drift Detection</h3>
                <span className="text-sky-400 text-xs font-mono mt-1 block">src/drift/engine.py</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                <code className="text-slate-200">compute_config_fingerprint()</code> hashes sorted, lowercased normalized key/value tuples with SHA-256 so whitespace changes do not trigger false drift. <code className="text-slate-200">detect_config_drift()</code> diffs added, modified, and removed items, while <code className="text-slate-200">compute_posture_delta()</code> classifies <code className="text-slate-200">SECURITY_IMPROVEMENT</code>, <code className="text-slate-200">SECURITY_DEGRADATION</code>, or <code className="text-slate-200">NEUTRAL</code>.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* 5. Engineering Decisions & AI Boundaries */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="bg-gradient-to-br from-black via-zinc-900/70 to-black border border-white/10 rounded-2xl p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="flex flex-col gap-5">
              <span className="text-sky-400 font-mono text-xs tracking-widest uppercase">AI Governance &amp; Normalization</span>
              <h2 className="font-mono text-2xl sm:text-3xl text-white">Separating Rules from AI</h2>
              <p className="text-slate-300 leading-relaxed text-base">
                Compliance rules and risk scoring never invoke an LLM. Downstream engines import only <code className="text-slate-200">NormalizedConfig</code>, keeping vendor parsing decoupled from security evaluation.
              </p>
              <p className="text-slate-400 leading-relaxed text-base">
                AI assistance is bounded to proposing semantic mappings for unknown CLI directives (<code className="text-slate-200">SemanticMappingService</code>), generating plain-English explanations, and extracting bounded query parameters. Unknown mapping proposals require human approval, and <code className="text-slate-200">redact_secrets()</code> strips private keys, passwords, hashes, SNMP community strings, and tokens before any external LLM call.
              </p>
            </div>

            <div className="flex flex-col gap-5 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-12 pt-8 lg:pt-0">
              <span className="text-sky-400 font-mono text-xs tracking-widest uppercase">Documented Trade-Offs</span>
              <h2 className="font-mono text-2xl sm:text-3xl text-white">Known Design Constraints</h2>
              <ul className="text-slate-300 space-y-4 font-mono text-xs sm:text-sm leading-relaxed">
                <li className="flex gap-3">
                  <span className="text-sky-400 shrink-0">[Order]</span>
                  <span><code className="text-white">detect_vendor()</code> uses a first-match line scan (Cisco &rarr; Juniper &rarr; Arista &rarr; PAN-OS &rarr; FortiOS); ambiguous configs resolve to the first matched vendor.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-sky-400 shrink-0">[Scope]</span>
                  <span><code className="text-white">ConfigItem.path</code> captures nested block ancestry for JunOS hierarchies and is intentionally left unused by flat-config rules.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-sky-400 shrink-0">[Score]</span>
                  <span><code className="text-white">compute_risk()</code> currently applies <code className="text-white">1.0</code> confidence across all rules, reserving <code className="text-white">0.9</code> for future AI-approved mappings.</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* 6. Testing and Reliability */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="border border-white/10 bg-black/40 rounded-2xl p-8 sm:p-12 flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <span className="text-sky-400 font-mono text-xs tracking-widest uppercase">Verification Scope</span>
            <h2 className="font-mono text-2xl sm:text-3xl text-white">Automated Test Suite</h2>
          </div>
          <p className="text-slate-300 leading-relaxed text-base max-w-4xl">
            The repository includes unit, integration, and API tests under <code className="text-slate-200">tests/</code> covering all five vendor parsers, compliance rules, normalization, drift detection, secret redaction, semantic mapping, and API routes. The project README reports <strong className="text-white">566 passing tests</strong> via <code className="text-sky-400">python -m pytest tests/ --tb=short -q</code> (reported by the repository README; not executed locally in this portfolio workspace).
          </p>
        </motion.section>

        {/* 7. Technology Stack */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <span className="text-sky-400 font-mono text-xs tracking-widest uppercase">Verified Dependencies</span>
            <h2 className="text-2xl sm:text-3xl font-mono text-white">Technology Stack</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "Python", role: "Core Engine & Parsers" },
              { name: "FastAPI", role: "REST API Layer" },
              { name: "Pydantic", role: "Schema Validation" },
              { name: "SQLAlchemy & SQLite", role: "Audit & Finding Store" },
              { name: "React & TypeScript", role: "Operations Dashboard" },
              { name: "Vite", role: "Frontend Build" },
              { name: "ReportLab", role: "PDF Audit Reports" },
              { name: "Pytest", role: "Test Suite" }
            ].map((item) => (
              <div key={item.name} className="border border-white/10 bg-black/40 rounded-xl p-4 flex flex-col gap-1">
                <span className="font-mono text-white text-sm font-bold">{item.name}</span>
                <span className="font-mono text-slate-500 text-xs">{item.role}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 8. Links / CTA */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          className="flex flex-col items-center justify-center text-center gap-6 py-12 border-t border-white/10"
        >
          <h2 className="text-3xl sm:text-4xl font-mono text-white">Inspect the Implementation</h2>
          <p className="text-slate-400 max-w-lg text-sm">
            Explore the vendor parsers, deterministic compliance rules, drift engine, and redaction pipeline on GitHub, or return to the Work directory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <Link
              href="/work"
              className="font-mono text-white border border-white/20 bg-white/5 px-8 py-3 rounded hover:bg-white/10 transition-colors text-sm"
            >
              Work Directory
            </Link>
            <a
              href="https://github.com/shriramrajat/CONFIGSENTINEL"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-black bg-sky-400 px-8 py-3 rounded hover:bg-sky-300 transition-colors font-bold shadow-[0_0_15px_rgba(56,189,248,0.3)] text-sm"
            >
              View Repository &rarr;
            </a>
          </div>
        </motion.section>
      </motion.div>
    </main>
  );
}
