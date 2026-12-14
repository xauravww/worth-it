"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { AIInput } from "@/components/ui/ai-input";
import { processSalaryRequest, SalaryResult } from "@/lib/salaryEngine";
import { ExternalLink, Globe } from "lucide-react";

const SUGGESTIONS = [
  "React Developer 3 yrs in Bengaluru at 14 LPA",
  "Product Manager 5 yrs in Mumbai",
  "Backend Engineer 2 yrs in Gurugram at 18 LPA",
  "Data Analyst 1 yr in Pune",
];

function SalaryContent() {
  const [result, setResult] = useState<SalaryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [currentQuery, setCurrentQuery] = useState("");
  const [initialValue, setInitialValue] = useState("");
  const searchParams = useSearchParams();
  const lastAutoQueryRef = useRef<string | null>(null);

  const handleSubmit = async (value: string) => {
    if (!value.trim()) return;
    setCurrentQuery(value);
    setLoading(true);
    try {
      const res = await processSalaryRequest(value);
      setResult(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const query = searchParams.get("q");
    if (query && lastAutoQueryRef.current !== query) {
      lastAutoQueryRef.current = query;
      setInitialValue(query);
      handleSubmit(query);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  return (
    <div className="max-w-3xl w-full mx-auto px-4 min-h-[calc(100vh-10rem)] flex flex-col justify-between pb-12">
        {!result && !loading ? (
          <div className="flex-1 flex flex-col items-center justify-center py-16 text-center">
            <span className="inline-block bg-brand-lime border-2 border-brand-black px-3 py-1 font-mono font-bold uppercase text-xs shadow-brutal-sm mb-4">
              Salary &amp; CTC Check
            </span>
            <p className="text-sm md:text-base font-mono text-gray-500 mb-8 max-w-lg">
              Enter your role, experience, city, and current CTC to see if you&apos;re paid fairly.
            </p>

            <div className="w-full mb-4">
              <AIInput
                onSubmit={handleSubmit}
                placeholder="e.g. React Developer 3 yrs in Bengaluru at 14 LPA"
                initialValue={initialValue}
                className="font-mono"
              />
            </div>

            <div className="flex flex-wrap justify-center gap-2 mt-4">
              {SUGGESTIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => {
                    setInitialValue(item);
                    handleSubmit(item);
                  }}
                  className="px-3 py-1.5 bg-white border-2 border-brand-black font-mono text-xs font-bold hover:bg-brand-lime transition-colors shadow-brutal-sm cursor-pointer"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="pt-8 space-y-6">
            {currentQuery && (
              <div className="flex justify-end">
                <div className="bg-brand-lime border-2 border-brand-black shadow-brutal-sm px-4 py-3 font-mono text-sm font-bold max-w-md">
                  {currentQuery}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-brand-lime border-2 border-brand-black flex items-center justify-center font-black text-xs shrink-0 shadow-brutal-sm">
                  W
                </div>
                <div className="bg-white border-2 border-brand-black px-5 py-4 shadow-brutal-sm flex items-center gap-3">
                  <span className="w-2.5 h-2.5 bg-brand-black rounded-full animate-ping" />
                  <p className="font-mono text-sm font-bold">
                    Benchmarking Indian CTC data...
                  </p>
                </div>
              </div>
            )}

            {result && !loading && (
              <div className="space-y-8">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 bg-brand-lime border-2 border-brand-black flex items-center justify-center font-black text-xs shrink-0 shadow-brutal-sm mt-1">
                    W
                  </div>

                  <div className="flex-1 bg-white border-2 border-brand-black shadow-brutal-lg overflow-hidden">
                    <div className="relative p-6 md:p-8 bg-brand-sky/30 overflow-hidden flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                      <span className="absolute -right-4 -bottom-4 text-7xl md:text-8xl font-black italic text-white/60 select-none pointer-events-none -rotate-6">
                        WORTH-IT
                      </span>
                      <div className="relative z-10">
                        <p className="text-xs font-mono font-bold uppercase tracking-widest text-brand-black/70 mb-1">
                          Fair Market CTC
                        </p>
                        <div className="text-5xl md:text-6xl font-black tracking-tighter">
                          ₹{result.marketCtcLpa} LPA
                        </div>
                      </div>

                      <span className="relative z-10 w-fit px-4 py-1.5 bg-brand-lime border-2 border-brand-black font-mono text-xs font-bold uppercase shadow-brutal-sm -rotate-2">
                        {result.verdict}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 border-t-2 border-b-2 border-brand-black bg-brand-gray/40 divide-x-2 divide-brand-black text-center">
                      <div className="p-3">
                        <div className="text-[10px] font-mono uppercase text-gray-500 font-bold">
                          Typical Range
                        </div>
                        <div className="font-mono text-xs md:text-sm font-bold mt-0.5">
                          {result.expectedRange}
                        </div>
                      </div>
                      <div className="p-3">
                        <div className="text-[10px] font-mono uppercase text-gray-500 font-bold">
                          Your CTC
                        </div>
                        <div className="font-mono text-xs md:text-sm font-bold mt-0.5">
                          {result.currentCtcLpa ? `₹${result.currentCtcLpa} LPA` : "—"}
                        </div>
                      </div>
                      <div className="p-3">
                        <div className="text-[10px] font-mono uppercase text-gray-500 font-bold">
                          Confidence
                        </div>
                        <div className="font-mono text-xs md:text-sm font-bold mt-0.5">
                          {result.confidence}
                        </div>
                      </div>
                    </div>

                    <div className="p-6 md:p-8">
                      <p className="text-sm md:text-base leading-relaxed text-brand-black/90">
                        {result.explanation}
                      </p>
                    </div>
                  </div>
                </div>

                {result.jobs && result.jobs.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-black uppercase tracking-tight text-xl">
                      Matching Open Roles ({result.jobs.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {result.jobs.map((job) => (
                        <a
                          key={job.id}
                          href={job.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block bg-white border-2 border-brand-black p-4 shadow-brutal-sm hover:-translate-y-1 hover:shadow-brutal hover:bg-brand-lime/15 transition-all"
                        >
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-brand-lime border border-brand-black">
                              {job.company}
                            </span>
                            <span className="font-mono text-[10px] uppercase text-gray-500">
                              {job.ats}
                            </span>
                          </div>
                          <h4 className="font-bold text-sm line-clamp-2 mb-1">{job.title}</h4>
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-mono text-xs text-gray-500 truncate">{job.location}</p>
                            {job.salary && (
                              <span className="px-2 py-0.5 bg-brand-sky/40 border border-brand-black font-mono text-[10px] font-bold uppercase whitespace-nowrap">
                                {job.salary}
                              </span>
                            )}
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {result.sources.length > 0 && (
                  <div className="space-y-4">
                    <h3 className="font-black uppercase tracking-tight text-xl flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      Market Sources ({result.sources.length})
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {result.sources.map((s, idx) => (
                        <a
                          key={idx}
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block bg-white border-2 border-brand-black p-4 shadow-brutal-sm hover:-translate-y-1 hover:shadow-brutal hover:bg-brand-lime/15 transition-all"
                        >
                          <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-brand-gray border border-brand-black inline-block mb-2">
                            {s.source}
                          </span>
                          <h4 className="font-bold text-sm line-clamp-2 mb-2">{s.title}</h4>
                          <span className="font-mono text-xs text-gray-500 flex items-center gap-1">
                            View <ExternalLink className="w-3 h-3" />
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {(loading || result) && (
          <div className="sticky bottom-4 z-30 pt-6">
            <AIInput
              onSubmit={handleSubmit}
              placeholder="Check another role..."
              className="font-mono"
            />
          </div>
        )}
      </div>
  );
}

export default function SalaryPage() {
  return (
    <main className="min-h-screen bg-brand-sky/10 text-brand-black font-sans selection:bg-brand-lime selection:text-brand-black flex flex-col items-center pt-6 lg:pt-10 overflow-x-hidden">
      <Suspense fallback={<div className="p-12 font-mono text-sm uppercase">Loading...</div>}>
        <SalaryContent />
      </Suspense>
    </main>
  );
}
