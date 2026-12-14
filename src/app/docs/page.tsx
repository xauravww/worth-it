"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Terminal } from "lucide-react";
import Link from "next/link";

export default function DocsPage() {
  const [origin, setOrigin] = useState("http://localhost:3000");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const salaryCurl = `curl -X POST ${origin}/api/salary \\
  -H "Content-Type: application/json" \\
  -d '{"query": "React Developer 3 yrs in Bengaluru at 14 LPA"}'`;

  const jobsCurl = `curl "${origin}/api/jobs?q=react&city=bengaluru&level=senior&offset=0&limit=30"`;

  return (
    <main className="bg-brand-white text-brand-black font-sans selection:bg-brand-lime selection:text-brand-black">
      <section className="border-b-2 border-brand-black bg-brand-sky/30 py-10 px-6">
        <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="inline-block bg-brand-lime border-2 border-brand-black px-3 py-1 font-mono font-bold uppercase text-xs shadow-brutal-sm mb-3">
              Docs
            </span>
            <h1 className="text-3xl md:text-5xl font-black uppercase tracking-tighter">
              API Reference
            </h1>
          </div>
          <Link
            href="/salary"
            className="w-fit bg-brand-black text-brand-white px-5 py-2.5 border-2 border-brand-black font-bold uppercase text-xs shadow-brutal hover:bg-brand-lime hover:text-brand-black transition-colors flex items-center gap-2"
          >
            Try Live <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-12 space-y-12">
        {/* 1. Salary API */}
        <div className="space-y-4">
          <h2 className="text-xl font-black uppercase tracking-tight">
            1. Salary &amp; CTC Check{" "}
            <span className="font-mono text-xs font-normal text-gray-500 normal-case">
              (no rate limits for a limited time)
            </span>
          </h2>
          <div className="bg-brand-black text-brand-lime border-2 border-brand-black p-5 shadow-brutal font-mono text-xs md:text-sm overflow-x-auto">
            <div className="flex items-center gap-2 text-white/60 mb-2 text-xs">
              <Terminal className="w-4 h-4" /> Request
            </div>
            <pre>{salaryCurl}</pre>
          </div>
          <div className="bg-brand-black text-brand-white border-2 border-brand-black p-5 shadow-brutal font-mono text-xs md:text-sm overflow-x-auto">
            <div className="text-white/60 mb-2 text-xs">Response</div>
            <pre>{`{
  "marketCtcLpa": 16.5,
  "verdict": "Fairly Paid",
  "expectedRange": "₹14 LPA - ₹22 LPA",
  "jobs": [
    { "company": "razorpay", "title": "Frontend Engineer", "ats": "greenhouse" }
  ]
}`}</pre>
          </div>
        </div>

        {/* 2. Jobs Search API */}
        <div className="space-y-4">
          <h2 className="text-xl font-black uppercase tracking-tight">
            2. Jobs Search{" "}
            <span className="font-mono text-xs font-normal text-gray-500 normal-case">
              (supports offset &amp; limit pagination)
            </span>
          </h2>
          <div className="border-2 border-brand-black bg-brand-gray/40 p-4 font-mono text-xs space-y-1.5">
            <div><strong>q</strong> — search keyword (role, company, or city)</div>
            <div><strong>city</strong> — <code>all</code> | <code>bengaluru</code> | <code>mumbai</code> | <code>hyderabad</code> | <code>pune</code> | <code>gurugram</code> | <code>remote</code></div>
            <div><strong>level</strong> — <code>all</code> | <code>intern</code> | <code>entry</code> | <code>senior</code></div>
            <div><strong>offset</strong> — starting row (default <code>0</code>) · <strong>limit</strong> — max rows per page (default <code>30</code>, max <code>100</code>)</div>
          </div>
          <div className="bg-brand-black text-brand-lime border-2 border-brand-black p-5 shadow-brutal font-mono text-xs md:text-sm overflow-x-auto">
            <div className="flex items-center gap-2 text-white/60 mb-2 text-xs">
              <Terminal className="w-4 h-4" /> Request
            </div>
            <pre>{jobsCurl}</pre>
          </div>
          <div className="bg-brand-black text-brand-white border-2 border-brand-black p-5 shadow-brutal font-mono text-xs md:text-sm overflow-x-auto">
            <div className="text-white/60 mb-2 text-xs">Response</div>
            <pre>{`{
  "jobs": [
    {
      "id": "gh-8213969003",
      "company": "tide",
      "title": "Senior Frontend Engineer",
      "location": "India, Bengaluru",
      "url": "https://job-boards.greenhouse.io/tide/jobs/8213969003"
    }
  ],
  "total": 412
}`}</pre>
          </div>
        </div>
      </section>
    </main>
  );
}
