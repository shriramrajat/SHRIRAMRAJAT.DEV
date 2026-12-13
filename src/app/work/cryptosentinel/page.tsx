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

export default function CryptoSentinelCaseStudy() {
  return (
    <main className="min-h-screen bg-[#0c0c0f] selection:bg-amber-400 selection:text-black overflow-hidden font-sans pb-32">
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
        <span className="text-amber-400 font-mono text-xs uppercase tracking-widest border border-amber-500/20 bg-amber-500/10 px-3 py-1 rounded-full hidden sm:block">
          Cryptographic Discovery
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
            <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse shadow-[0_0_10px_#fbbf24]" />
            <span className="font-mono text-amber-400 text-sm tracking-widest uppercase">System Specs // SIH 26164 (ECDAT)</span>
          </motion.div>

          <div className="overflow-hidden flex flex-wrap">
            {"CryptoSentinel.".split("").map((char, index) => (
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
            {"An enterprise cryptographic discovery and analysis tool (ECDAT) that statically scans repositories to inventory algorithms, key lengths, cipher modes, and PEM certificates.".split(" ").map((word, i) => (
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
            {["Python", "FastAPI", "React", "TypeScript", "cryptography", "Pytest"].map((tech) => (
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
          <div className="absolute top-0 left-0 w-1 h-full bg-amber-400" />
          <div className="md:col-span-3 mb-2">
            <h2 className="font-mono text-white text-2xl">The Problem</h2>
            <p className="font-sans text-slate-400 mt-3 text-lg leading-relaxed max-w-4xl">
              Large repositories scatter cryptographic primitives—hashes, symmetric ciphers, key generators, and PEM certificates—across multiple languages and directories. Manual audits miss deprecated algorithms or weak parameters, while naive text grepping produces false positives on commented-out code and lacks structured evidence.
            </p>
          </div>
          {[
            { id: "01", text: "Strip language-specific comments before matching while preserving line numbers." },
            { id: "02", text: "Combine Python AST inspection with multi-language regex rules and deduplication." },
            { id: "03", text: "Emit deterministic SHA-256 asset IDs and normalized repo-relative file paths." }
          ].map((rule) => (
            <motion.div
              whileHover={{ y: -4 }}
              key={rule.id}
              className="flex flex-col gap-3 p-6 bg-black/40 border border-white/5 rounded-xl"
            >
              <span className="font-mono text-amber-400 text-lg">{rule.id}</span>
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
            <span className="text-amber-400 font-mono text-xs tracking-widest uppercase">Discovery Pipeline</span>
            <h2 className="text-3xl sm:text-4xl font-mono text-white">Scanning Architecture</h2>
          </div>

          <div className="w-full bg-[#070709] border border-white/10 rounded-2xl p-6 sm:p-10 relative overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">01 // Discovery</span>
                <h3 className="font-mono text-white text-base font-bold">File Walk</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  <code className="text-slate-200">Scanner.discover_files()</code> walks source trees while skipping <code className="text-slate-200">.git</code>, <code className="text-slate-200">node_modules</code>, <code className="text-slate-200">venv</code>, and build artifacts.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">02 // Preprocessing</span>
                <h3 className="font-mono text-white text-base font-bold">Comment Strip</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Detects language by extension and runs <code className="text-slate-200">strip_comments_from_lines()</code> to blank out comments without shifting line numbers.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-amber-500/30 bg-amber-500/5 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">03 // Analysis</span>
                <h3 className="font-mono text-white text-base font-bold">AST &amp; Regex</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  <code className="text-slate-200">PythonASTScanner</code> inspects Python ASTs; <code className="text-slate-200">REGEX_RULES</code> scan supported languages and PEM headers.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">04 // Deduplication</span>
                <h3 className="font-mono text-white text-base font-bold">AST Priority</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Duplicate regex hits on the same <code className="text-slate-200">(line_number, algorithm)</code> pair as an AST hit are discarded.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-amber-400 uppercase tracking-widest">05 // Output</span>
                <h3 className="font-mono text-white text-base font-bold">CryptoAsset</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Emits structured <code className="text-slate-200">CryptoAsset</code> objects with <code className="text-slate-200">Evidence</code>, SHA-256 <code className="text-slate-200">asset_id</code>, and POSIX paths.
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
            <span className="text-amber-400 font-mono text-xs tracking-widest uppercase">Verified Implementation</span>
            <h2 className="text-3xl sm:text-4xl font-mono text-white">Core Engineering</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-mono text-white">Python AST &amp; Multi-Language Regex</h3>
                <span className="text-amber-400 text-xs font-mono mt-1 block">src/ecdat/ast_parser.py &amp; rules.py</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                <code className="text-slate-200">PythonASTScanner</code> (<code className="text-slate-200">ast.NodeVisitor</code>) extracts structural algorithm calls, static vs. dynamic key lengths, and cipher modes. <code className="text-slate-200">REGEX_RULES</code> extend coverage across Java, C/C++, JS/TS, Go, Rust, PHP, C#, and Kotlin.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-mono text-white">Parameter &amp; PEM Extraction</h3>
                <span className="text-amber-400 text-xs font-mono mt-1 block">Algorithm, Key Length, Mode, Padding</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                Where present in source calls, the scanner extracts <code className="text-slate-200">key_length</code>, cipher <code className="text-slate-200">mode</code>, and <code className="text-slate-200">padding</code> (e.g., Java <code className="text-slate-200">Cipher.getInstance</code> strings and OpenSSL EVP calls), alongside PEM key/certificate headers and X.509 metadata.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-mono text-white">Deterministic SHA-256 Asset IDs</h3>
                <span className="text-amber-400 text-xs font-mono mt-1 block">src/ecdat/models.py</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                Each discovered asset receives a deterministic SHA-256 <code className="text-slate-200">asset_id</code> derived from its normalized location and algorithm identity, ensuring identical scans produce stable identifiers across runs.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="border-b border-white/10 pb-4">
                <h3 className="text-xl font-mono text-white">Normalized Repo-Relative Paths</h3>
                <span className="text-amber-400 text-xs font-mono mt-1 block">normalize_relative_path()</span>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                <code className="text-slate-200">normalize_relative_path()</code> strips machine-specific absolute prefixes (<code className="text-slate-200">C:\...</code> or <code className="text-slate-200">/home/...</code>) and converts paths to forward-slash POSIX strings relative to the scanned root directory.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* 5. Role & Team Contributions */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="bg-gradient-to-br from-black via-zinc-900/70 to-black border border-white/10 rounded-2xl p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-amber-400 font-mono text-xs tracking-widest uppercase">Collaborative Engineering // SIH 26164</span>
              <h2 className="font-mono text-2xl sm:text-3xl text-white">My Role &amp; Team Contributions</h2>
            </div>
            <p className="text-slate-300 leading-relaxed text-base max-w-4xl">
              CryptoSentinel (ECDAT) was built as a team project for Smart India Hackathon (PS ID: SIH 26164) with explicit module ownership documented in the repository README:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-amber-500/30 bg-amber-500/5 rounded-xl p-6 flex flex-col gap-2">
                <span className="font-mono text-amber-400 text-xs uppercase tracking-widest">Tech Lead</span>
                <h3 className="font-mono text-white text-lg font-bold">Rajat (shriramrajat)</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Served as Tech Lead. Recent repository commit history shows Rajat leading Phase 2–6 integration, FastAPI endpoints, enterprise inventory/drift/posture tracking, PQC migration modules, compliance hardening, and the React dashboard.
                </p>
              </div>
              <div className="border border-white/10 bg-black/40 rounded-xl p-6 flex flex-col gap-2">
                <span className="font-mono text-slate-400 text-xs uppercase tracking-widest">Scanner Owner</span>
                <h3 className="font-mono text-white text-lg font-bold">Rohan (rskusalkar78)</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Documented in the repository README as Scanner Owner responsible for the core cryptographic discovery scanner implementation.
                </p>
              </div>
              <div className="border border-white/10 bg-black/40 rounded-xl p-6 flex flex-col gap-2">
                <span className="font-mono text-slate-400 text-xs uppercase tracking-widest">Validation Owner</span>
                <h3 className="font-mono text-white text-lg font-bold">Matin (shaikhmatin723-blip)</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Documented in the repository README as Validation Owner and owner of the planned Phase 3 CycloneDX CBOM validation area.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 6. Testing & Limitations */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="border border-white/10 bg-black/40 rounded-2xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12"
        >
          <div className="flex flex-col gap-4">
            <span className="text-amber-400 font-mono text-xs tracking-widest uppercase">Test Suite</span>
            <h2 className="font-mono text-2xl text-white">Validation &amp; Automated Tests</h2>
            <p className="text-slate-300 text-base leading-relaxed">
              The repository README documents 40 core scanner tests (<code className="text-slate-200">tests/run_tests.py</code>) covering recursive discovery, Python AST and regex detection, Java/C/PEM fixtures, comment filtering, deterministic SHA-256 IDs, path normalization, and a zero-detection clean-code baseline. Additional test files under <code className="text-slate-200">tests/</code> cover API routes, CBOM, certificates, and Phase 2–6 modules (not executed locally in this workspace).
            </p>
          </div>
          <div className="flex flex-col gap-4 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-12 pt-8 lg:pt-0">
            <span className="text-amber-400 font-mono text-xs tracking-widest uppercase">Scope Boundaries</span>
            <h2 className="font-mono text-2xl text-white">Documented Limitations</h2>
            <ul className="text-slate-300 space-y-3 font-mono text-xs sm:text-sm leading-relaxed">
              <li className="flex gap-3">
                <span className="text-amber-400 shrink-0">[Reflect]</span>
                <span>Indirect dynamic reflection (<code className="text-white">Class.forName</code> in Java or dynamic <code className="text-white">getattr</code> in Python) is not symbolically executed.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-400 shrink-0">[Regex]</span>
                <span>Line-by-line regex rules for Java/C may miss cryptographic calls split across multiple lines.</span>
              </li>
              <li className="flex gap-3">
                <span className="text-amber-400 shrink-0">[Scope]</span>
                <span>Static source/config scanning does not guarantee complete cryptographic coverage across compiled binaries or runtime-loaded keys.</span>
              </li>
            </ul>
          </div>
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
            <span className="text-amber-400 font-mono text-xs tracking-widest uppercase">Verified Dependencies</span>
            <h2 className="text-2xl sm:text-3xl font-mono text-white">Technology Stack</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "Python", role: "AST & Regex Scanner" },
              { name: "FastAPI", role: "REST API" },
              { name: "Pydantic", role: "Request/Response Schemas" },
              { name: "cryptography", role: "X.509 & Crypto Parsing" },
              { name: "React & TypeScript", role: "Frontend Dashboard" },
              { name: "Vite", role: "Frontend Build" },
              { name: "Uvicorn", role: "ASGI Server" },
              { name: "Pytest", role: "Automated Test Suite" }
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
            Explore the ECDAT scanner, AST parser, rule definitions, and team documentation on GitHub, or return to the Work directory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <Link
              href="/work"
              className="font-mono text-white border border-white/20 bg-white/5 px-8 py-3 rounded hover:bg-white/10 transition-colors text-sm"
            >
              Work Directory
            </Link>
            <a
              href="https://github.com/shriramrajat/CRYPTOSENTINEL"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-black bg-amber-400 px-8 py-3 rounded hover:bg-amber-300 transition-colors font-bold shadow-[0_0_15px_rgba(251,191,36,0.3)] text-sm"
            >
              View Repository &rarr;
            </a>
          </div>
        </motion.section>
      </motion.div>
    </main>
  );
}
