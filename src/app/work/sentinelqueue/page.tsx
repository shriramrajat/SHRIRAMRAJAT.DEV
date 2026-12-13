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

export default function SentinelQueueCaseStudy() {
  return (
    <main className="min-h-screen bg-[#0c0c0f] selection:bg-teal-400 selection:text-black overflow-hidden font-sans pb-32">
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
        <span className="text-teal-400 font-mono text-xs uppercase tracking-widest border border-teal-500/20 bg-teal-500/10 px-3 py-1 rounded-full hidden sm:block">
          Distributed Job Queue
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
            <div className="w-2 h-2 bg-teal-400 rounded-full animate-pulse shadow-[0_0_10px_#2dd4bf]" />
            <span className="font-mono text-teal-400 text-sm tracking-widest uppercase">System Specs // Distributed Queue</span>
          </motion.div>

          <div className="overflow-hidden flex flex-wrap">
            {"SentinelQueue.".split("").map((char, index) => (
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
            {"A distributed background job processing system built to decouple heavy, long-running workloads from the synchronous HTTP request lifecycle.".split(" ").map((word, i) => (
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
            {["Python", "FastAPI", "PostgreSQL", "Redis", "Docker"].map((tech) => (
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
          <div className="absolute top-0 left-0 w-1 h-full bg-teal-400" />
          <div className="md:col-span-3 mb-2">
            <h2 className="font-mono text-white text-2xl">The Problem</h2>
            <p className="font-sans text-slate-400 mt-3 text-lg leading-relaxed max-w-4xl">
              Executing slow operations—such as generating large PDFs or running model training—inside a synchronous HTTP handler ties up server connections, increases tail latency, and risks request timeouts. SentinelQueue moves execution out of the request path: the API accepts the job, persists it, and returns <code className="font-mono text-teal-400 text-sm">202 Accepted</code> immediately while separate worker and scheduler processes handle execution.
            </p>
          </div>
          {[
            { id: "01", text: "Return 202 Accepted immediately instead of blocking HTTP clients on slow work." },
            { id: "02", text: "Keep PostgreSQL as the durable source of truth for payloads and job state." },
            { id: "03", text: "Isolate repeated task failures via bounded retries and a dead-letter state." }
          ].map((rule) => (
            <motion.div
              whileHover={{ y: -4 }}
              key={rule.id}
              className="flex flex-col gap-3 p-6 bg-black/40 border border-white/5 rounded-xl"
            >
              <span className="font-mono text-teal-400 text-lg">{rule.id}</span>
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
            <span className="text-teal-400 font-mono text-xs tracking-widest uppercase">System Topology</span>
            <h2 className="text-3xl sm:text-4xl font-mono text-white">End-to-End Request &amp; Execution Flow</h2>
          </div>

          <div className="w-full bg-[#070709] border border-white/10 rounded-2xl p-6 sm:p-10 relative overflow-hidden">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative z-10">
              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-teal-400 uppercase tracking-widest">01 // Ingestion</span>
                <h3 className="font-mono text-white text-base font-bold">FastAPI API</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  <code className="text-slate-200">POST /jobs/</code> checks if <code className="text-slate-200">execute_at</code> is in the future and returns <code className="text-teal-400">202 Accepted</code>.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-teal-500/30 bg-teal-500/5 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-teal-400 uppercase tracking-widest">02 // Persistence</span>
                <h3 className="font-mono text-white text-base font-bold">PostgreSQL</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Stores the full <code className="text-slate-200">Job</code> row, JSON payload, priority, retry count, and lifecycle status (<code className="text-slate-200">QUEUED</code> or <code className="text-slate-200">SCHEDULED</code>).
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-teal-400 uppercase tracking-widest">03 // Routing</span>
                <h3 className="font-mono text-white text-base font-bold">Redis Queues</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Immediate jobs push only the UUID string via <code className="text-slate-200">LPUSH</code> onto <code className="text-slate-200">queue:high</code>, <code className="text-slate-200">queue:medium</code>, or <code className="text-slate-200">queue:low</code>.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-teal-400 uppercase tracking-widest">04 // Execution</span>
                <h3 className="font-mono text-white text-base font-bold">Worker Process</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Polls Redis with <code className="text-slate-200">BRPOP</code> in priority order, fetches the payload from PostgreSQL, and runs the registered task.
                </p>
              </div>

              <div className="flex flex-col gap-2 border border-white/10 bg-black/60 p-5 rounded-xl">
                <span className="font-mono text-[10px] text-teal-400 uppercase tracking-widest">05 // Delayed Jobs</span>
                <h3 className="font-mono text-white text-base font-bold">Scheduler Daemon</h3>
                <p className="text-slate-400 text-xs leading-relaxed">
                  Wakes every 10s to query <code className="text-slate-200">SCHEDULED</code> jobs with <code className="text-slate-200">execute_at &lt;= now</code>, marks them <code className="text-slate-200">QUEUED</code>, and pushes IDs to Redis.
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* 4. Engineering Decisions */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="flex flex-col gap-10"
        >
          <div className="flex flex-col gap-2">
            <span className="text-teal-400 font-mono text-xs tracking-widest uppercase">Implementation Choices</span>
            <h2 className="text-3xl sm:text-4xl font-mono text-white">Engineering Decisions</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-mono text-white">Claim Check Pattern</h3>
                  <span className="text-teal-400 text-xs font-mono mt-1 block">app/api/jobs.py &rarr; app/workers/main.py</span>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                Instead of serializing large JSON payloads into Redis memory, the API writes the full payload to PostgreSQL and pushes only <code className="text-slate-200">str(new_job.id)</code> onto the Redis list. Workers pop the UUID and fetch the payload directly from PostgreSQL when starting execution.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-mono text-white">PostgreSQL as Source of Truth</h3>
                  <span className="text-teal-400 text-xs font-mono mt-1 block">app/models/job.py</span>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                Redis acts strictly as an ephemeral routing queue. All authoritative state—<code className="text-slate-200">status</code>, <code className="text-slate-200">payload</code>, <code className="text-slate-200">retry_count</code>, <code className="text-slate-200">worker_id</code>, timestamps, and <code className="text-slate-200">error_message</code>—is stored in PostgreSQL and queried via <code className="text-slate-200">GET /jobs/&#123;job_id&#125;</code>.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-mono text-white">Priority Queues &amp; State Guards</h3>
                  <span className="text-teal-400 text-xs font-mono mt-1 block">BRPOP queue:high &rarr; medium &rarr; low</span>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                Workers call <code className="text-slate-200">redis_client.brpop([&quot;queue:high&quot;, &quot;queue:medium&quot;, &quot;queue:low&quot;], timeout=5)</code> so high-priority work drains first. Before running a task, <code className="text-slate-200">process_job</code> verifies the job is in <code className="text-slate-200">QUEUED</code> or <code className="text-slate-200">RETRYING</code> before transitioning it to <code className="text-slate-200">RUNNING</code>.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col gap-4 border border-white/5 bg-black/40 p-8 rounded-2xl">
              <div className="flex justify-between items-start border-b border-white/10 pb-4">
                <div>
                  <h3 className="text-xl font-mono text-white">Decoupled Delayed Scheduling</h3>
                  <span className="text-teal-400 text-xs font-mono mt-1 block">app/scheduler/main.py</span>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed text-base">
                Jobs submitted with a future <code className="text-slate-200">execute_at</code> timestamp are persisted as <code className="text-slate-200">SCHEDULED</code> and withheld from Redis. A separate scheduler process polls PostgreSQL every 10 seconds for due jobs, transitions them to <code className="text-slate-200">QUEUED</code>, and pushes their IDs to Redis.
              </p>
            </motion.div>
          </div>
        </motion.section>

        {/* 5. Reliability & Testing */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="bg-gradient-to-br from-black via-zinc-900/70 to-black border border-white/10 rounded-2xl p-8 sm:p-12 relative overflow-hidden"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="flex flex-col gap-5">
              <span className="text-teal-400 font-mono text-xs tracking-widest uppercase">Failure Handling</span>
              <h2 className="font-mono text-2xl sm:text-3xl text-white">Retries, Dead-Letter &amp; Redis Boundaries</h2>
              <p className="text-slate-300 leading-relaxed text-base">
                When <code className="text-slate-200">process_job</code> catches an exception, it stores <code className="text-slate-200">error_message</code> and increments <code className="text-slate-200">retry_count</code>. Below <code className="text-slate-200">MAX_RETRIES = 3</code>, the job is marked <code className="text-slate-200">RETRYING</code> and re-pushed to Redis. On the 3rd failure, it transitions to <code className="text-slate-200">DEAD_LETTER</code> and is not re-queued.
              </p>
              <div className="p-4 border-l-2 border-amber-400 bg-amber-500/5 rounded text-sm text-slate-300 leading-relaxed">
                <strong className="block text-amber-400 font-mono mb-1">Observed Redis Behavior in Code:</strong>
                The worker (<code className="text-slate-200">run_worker</code>) and scheduler (<code className="text-slate-200">run_scheduler</code>) wrap their polling loops in <code className="text-slate-200">try/except</code> with 5s and 10s backoff sleeps so Redis outages do not crash those loops. However, <code className="text-slate-200">POST /jobs/</code> does not wrap <code className="text-slate-200">redis_client.lpush</code> in a fallback handler, and no automatic Redis queue re-hydration job runs on startup.
              </div>
            </div>

            <div className="flex flex-col gap-5 border-t lg:border-t-0 lg:border-l border-white/10 lg:pl-12 pt-8 lg:pt-0">
              <span className="text-teal-400 font-mono text-xs tracking-widest uppercase">Automated Verification</span>
              <h2 className="font-mono text-2xl sm:text-3xl text-white">Pytest Suite Coverage</h2>
              <p className="text-slate-400 leading-relaxed text-base">
                The test suite (<code className="text-slate-200">tests/test_api.py</code> and <code className="text-slate-200">tests/test_worker.py</code>) overrides the database with an in-memory SQLite session and mocks <code className="text-slate-200">redis_client</code> to verify:
              </p>
              <ul className="text-slate-300 space-y-3 font-mono text-xs sm:text-sm leading-relaxed">
                <li className="flex gap-3">
                  <span className="text-teal-400 shrink-0">[API]</span>
                  <span>Immediate jobs return <code className="text-white">202</code> with <code className="text-white">queued</code> status and call <code className="text-white">LPUSH</code> on the priority queue.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-teal-400 shrink-0">[API]</span>
                  <span>Future <code className="text-white">execute_at</code> jobs return <code className="text-white">202</code> with <code className="text-white">scheduled</code> status and skip Redis <code className="text-white">LPUSH</code>.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-teal-400 shrink-0">[MON]</span>
                  <span><code className="text-white">GET /monitor/</code> reports per-queue Redis lengths via <code className="text-white">LLEN</code>.</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-teal-400 shrink-0">[WRK]</span>
                  <span>Successful execution sets <code className="text-white">COMPLETED</code>; forced failures retry twice (<code className="text-white">RETRYING</code>) and move to <code className="text-white">DEAD_LETTER</code> on attempt 3 without re-queuing.</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.section>

        {/* 6. Technology Stack */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="flex flex-col gap-6"
        >
          <div className="flex flex-col gap-2">
            <span className="text-teal-400 font-mono text-xs tracking-widest uppercase">Verified Dependencies</span>
            <h2 className="text-2xl sm:text-3xl font-mono text-white">Technology Stack</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { name: "Python", role: "Core Language" },
              { name: "FastAPI", role: "HTTP API & Swagger" },
              { name: "PostgreSQL", role: "Durable Job Store" },
              { name: "Redis", role: "Priority Queue Broker" },
              { name: "Docker", role: "Multi-Service Compose" },
              { name: "SQLAlchemy", role: "ORM & State Queries" },
              { name: "Uvicorn", role: "ASGI Server" },
              { name: "Pytest", role: "API & Worker Tests" }
            ].map((item) => (
              <div key={item.name} className="border border-white/10 bg-black/40 rounded-xl p-4 flex flex-col gap-1">
                <span className="font-mono text-white text-sm font-bold">{item.name}</span>
                <span className="font-mono text-slate-500 text-xs">{item.role}</span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* 7. Links / CTA */}
        <motion.section
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={fadeUp}
          className="flex flex-col items-center justify-center text-center gap-6 py-12 border-t border-white/10"
        >
          <h2 className="text-3xl sm:text-4xl font-mono text-white">Inspect the Implementation</h2>
          <p className="text-slate-400 max-w-lg text-sm">
            Review the FastAPI endpoints, worker loop, scheduler daemon, and Pytest suite in the repository, or return to the Work directory.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 mt-2">
            <Link
              href="/work"
              className="font-mono text-white border border-white/20 bg-white/5 px-8 py-3 rounded hover:bg-white/10 transition-colors text-sm"
            >
              Work Directory
            </Link>
            <a
              href="https://github.com/shriramrajat/SENTINELQUEUE"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-black bg-teal-400 px-8 py-3 rounded hover:bg-teal-300 transition-colors font-bold shadow-[0_0_15px_rgba(45,212,191,0.3)] text-sm"
            >
              View Repository &rarr;
            </a>
          </div>
        </motion.section>
      </motion.div>
    </main>
  );
}
