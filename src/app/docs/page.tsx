"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Terminal } from "lucide-react";
import Link from "next/link";

export default function DocsPage() {
  const [origin, setOrigin] = useState("http://localhost:3000");

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const curlExample = `curl -X POST ${origin}/api/price-check \\
  -H "Content-Type: application/json" \\
  -d '{"query": "MacBook Air M3 in Mumbai"}'`;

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
            href="/demo"
            className="w-fit bg-brand-black text-brand-white px-5 py-2.5 border-2 border-brand-black font-bold uppercase text-xs shadow-brutal hover:bg-brand-lime hover:text-brand-black transition-colors flex items-center gap-2"
          >
            Try Live <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-6 py-12 space-y-8">
        <div className="space-y-3">
          <h2 className="text-xl font-black uppercase tracking-tight">
            Request (cURL){" "}
            <span className="font-mono text-xs font-normal text-gray-500 normal-case">
              (no rate limits for a limited time)
            </span>
          </h2>
          <div className="bg-brand-black text-brand-lime border-2 border-brand-black p-5 shadow-brutal font-mono text-xs md:text-sm overflow-x-auto">
            <div className="flex items-center gap-2 text-white/60 mb-2 text-xs">
              <Terminal className="w-4 h-4" /> Shell
            </div>
            <pre>{curlExample}</pre>
          </div>
        </div>

        <div className="space-y-3">
          <h2 className="text-xl font-black uppercase tracking-tight">
            Response
          </h2>
          <div className="bg-brand-black text-brand-white border-2 border-brand-black p-5 shadow-brutal font-mono text-xs md:text-sm overflow-x-auto">
            <pre>{`{
  "price": 84900,
  "analysis": {
    "verdict": "Fair Deal",
    "expectedPriceRange": "₹83,000 - ₹95,000"
  },
  "webData": [{ "source": "flipkart.com", "title": "...", "url": "..." }]
}`}</pre>
          </div>
        </div>
      </section>
    </main>
  );
}
