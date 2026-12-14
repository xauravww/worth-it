"use client";

import { useState, useEffect, Suspense, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { AIInput } from "@/components/ui/ai-input";
import { CreativeLoader } from "@/components/ui/creative-loader";
import { processPriceRequest, reportUnparsedUrl } from "@/lib/actions";
import {
  CheckCircle2,
  ExternalLink,
  User,
  MapPin,
  Clock,
  AlertCircle,
  Zap,
  Terminal,
  Globe,
  Search,
} from "lucide-react";
import { toast, Toaster } from "react-hot-toast";

interface WebSearchResult {
  title: string;
  body: string;
  source: string;
  url: string;
  date: string;
  price?: string;
}

interface PriceEntry {
  id: string;
  item: string;
  location: string;
  price: number;
  timestamp: Date | string;
  isTrusted: boolean;
}

interface AnalysisResult {
  expectedPriceRange: string;
  verdict:
    | "Likely Underpriced"
    | "Fair Deal"
    | "Slightly High"
    | "Likely Overpriced"
    | "Analysis Pending";
  confidence: "Low" | "Medium" | "High";
  explanation: string;
}

interface PriceResult {
  price: number;
  analysis: AnalysisResult;
  confidenceScore?: number;
  webData?: WebSearchResult[];
  relatedEntries?: PriceEntry[];
  timestamp?: string;
}

const LOADING_MESSAGES = [
  "Searching live stores...",
  "Checking recent price drops...",
  "Comparing across retailers...",
  "Verifying seller listings...",
  "Calculating fair market price...",
  "Preparing your verdict...",
];

const SUGGESTIONS = [
  "iPhone 15 128GB in Mumbai",
  "Sony WH-1000XM5",
  "MacBook Air M3",
  "Keychron Q1 Pro",
];

function WorthItContent() {
  const [result, setResult] = useState<PriceResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [deepSearch, setDeepSearch] = useState(false);
  const [initialValue, setInitialValue] = useState("");
  const [currentQuery, setCurrentQuery] = useState("");
  const [showMoreWeb, setShowMoreWeb] = useState(false);
  const [reportedUrls, setReportedUrls] = useState<Set<string>>(new Set());
  const [elapsedTime, setElapsedTime] = useState(0);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const searchParams = useSearchParams();
  const loaderRef = useRef<HTMLDivElement>(null);
  const lastAutoQueryRef = useRef<string | null>(null);

  const handleSubmit = async (value: string, forceDeep?: boolean) => {
    if (!value.trim()) return;

    setCurrentQuery(value);
    setShowMoreWeb(false);
    setReportedUrls(new Set());
    setLoading(true);
    setElapsedTime(0);
    setLoadingMessageIndex(0);

    const startTime = Date.now();
    const timerInterval = setInterval(() => {
      setElapsedTime((Date.now() - startTime) / 1000);
    }, 100);

    const messageInterval = setInterval(() => {
      setLoadingMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 2500);

    try {
      const data = await processPriceRequest(value, forceDeep ?? deepSearch);
      setResult(data as PriceResult);
    } catch {
      toast.error("Failed to fetch price data. Please try again.");
    } finally {
      clearInterval(timerInterval);
      clearInterval(messageInterval);
      setLoading(false);
    }
  };

  const handleReport = async (e: React.MouseEvent, item: WebSearchResult) => {
    e.preventDefault();
    e.stopPropagation();
    const res = await reportUnparsedUrl(item.url, item.title, currentQuery);
    if (res.success) {
      setReportedUrls((prev) => new Set(prev).add(item.url));
      toast.success("URL reported for analysis");
    } else {
      toast.error("Failed to report URL");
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
          <p className="text-sm md:text-base font-mono text-gray-500 mb-8 max-w-lg">
            Ask for any product or paste a link to check its real market price.
          </p>

          <div className="w-full mb-4">
            <AIInput
              onSubmit={handleSubmit}
              placeholder="Ask Worth-It... e.g. iPhone 15 128GB in Mumbai"
              initialValue={initialValue}
              className="font-mono"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-4 mb-6">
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
          {/* User Message Bubble */}
          {currentQuery && (
            <div className="flex justify-end">
              <div className="bg-brand-lime border-2 border-brand-black shadow-brutal-sm px-4 py-3 font-mono text-sm font-bold max-w-md">
                {currentQuery}
              </div>
            </div>
          )}

          {/* Loading State - ChatGPT-style inline thinking */}
          {loading && (
            <div ref={loaderRef} className="flex items-start gap-3">
              <div className="w-8 h-8 bg-brand-lime border-2 border-brand-black flex items-center justify-center font-black text-xs shrink-0 shadow-brutal-sm">
                W
              </div>
              <div className="bg-white border-2 border-brand-black px-5 py-4 shadow-brutal-sm flex items-center gap-3">
                <span className="w-2.5 h-2.5 bg-brand-black rounded-full animate-ping" />
                <p
                  key={loadingMessageIndex}
                  className="font-mono text-sm font-bold text-brand-black"
                >
                  {LOADING_MESSAGES[loadingMessageIndex]}
                </p>
                <span className="font-mono text-xs text-gray-400 tabular-nums ml-2">
                  {elapsedTime.toFixed(1)}s
                </span>
              </div>
            </div>
          )}

          {/* Result State */}
          {result && !loading && (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 space-y-8">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-brand-lime border-2 border-brand-black flex items-center justify-center font-black text-xs shrink-0 shadow-brutal-sm mt-1">
                  W
                </div>

                <div className="flex-1 bg-white border-2 border-brand-black shadow-brutal-lg overflow-hidden">
                  {result.price > 0 ? (
                    <>
                      <div className="relative p-6 md:p-8 bg-brand-sky/30 overflow-hidden flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                        <span className="absolute -right-4 -bottom-4 text-7xl md:text-8xl font-black italic text-white/60 select-none pointer-events-none -rotate-6">
                          WORTH-IT
                        </span>
                        <div className="relative z-10">
                          <p className="text-xs font-mono font-bold uppercase tracking-widest text-brand-black/70 mb-1">
                            Average Market Price
                          </p>
                          <div className="text-5xl md:text-6xl font-black tracking-tighter">
                            ₹{result.price.toLocaleString()}
                          </div>
                        </div>

                        <span className="relative z-10 w-fit px-4 py-1.5 bg-brand-lime border-2 border-brand-black font-mono text-xs font-bold uppercase shadow-brutal-sm -rotate-2">
                          {result.analysis.verdict}
                        </span>
                      </div>

                      <div className="grid grid-cols-3 border-t-2 border-b-2 border-brand-black bg-brand-gray/40 divide-x-2 divide-brand-black text-center">
                        <div className="p-3">
                          <div className="text-[10px] font-mono uppercase text-gray-500 font-bold">
                            Typical Range
                          </div>
                          <div className="font-mono text-xs md:text-sm font-bold mt-0.5">
                            {result.analysis.expectedPriceRange}
                          </div>
                        </div>
                        <div className="p-3">
                          <div className="text-[10px] font-mono uppercase text-gray-500 font-bold">
                            Confidence
                          </div>
                          <div className="font-mono text-xs md:text-sm font-bold mt-0.5">
                            {result.analysis.confidence}
                          </div>
                        </div>
                        <div className="p-3">
                          <div className="text-[10px] font-mono uppercase text-gray-500 font-bold">
                            Stores Found
                          </div>
                          <div className="font-mono text-xs md:text-sm font-bold mt-0.5">
                            {result.webData?.length || 0}
                          </div>
                        </div>
                      </div>

                      <div className="p-6 md:p-8">
                        <p className="text-sm md:text-base leading-relaxed text-brand-black/90">
                          {result.analysis.explanation}
                        </p>
                      </div>
                    </>
                  ) : (
                    <div className="p-6 md:p-8 flex items-center gap-4">
                      <AlertCircle className="w-8 h-8 shrink-0 text-brand-black" />
                      <p className="text-sm md:text-base text-gray-700">
                        {result.analysis.explanation ||
                          "Could not find a clear price for this product. Try adding a city or model name."}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Web Sources */}
              {result.webData && result.webData.length > 0 && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-black uppercase tracking-tight text-xl flex items-center gap-2">
                      <Globe className="w-5 h-5" />
                      Store Listings ({result.webData.length})
                    </h3>
                    {result.webData.length > 4 && (
                      <button
                        type="button"
                        onClick={() => setShowMoreWeb(!showMoreWeb)}
                        className="font-mono text-xs font-bold uppercase underline cursor-pointer"
                      >
                        {showMoreWeb ? "Show Less" : "Show All"}
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {(showMoreWeb
                      ? result.webData
                      : result.webData.slice(0, 4)
                    ).map((item, idx) => (
                      <a
                        key={idx}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block bg-white border-2 border-brand-black p-4 shadow-brutal-sm hover:-translate-y-1 hover:shadow-brutal hover:bg-brand-lime/15 transition-all duration-200"
                      >
                        <div className="flex justify-between items-start gap-2 mb-2">
                          <span className="font-mono text-[10px] font-bold uppercase px-2 py-0.5 bg-brand-gray border border-brand-black">
                            {item.source}
                          </span>
                          {item.price && (
                            <span className="font-mono text-xs font-bold bg-brand-lime px-2 py-0.5 border border-brand-black">
                              {item.price}
                            </span>
                          )}
                        </div>
                        <h4 className="font-bold text-sm line-clamp-2 mb-2">
                          {item.title}
                        </h4>
                        <div className="flex items-center justify-between text-xs font-mono text-gray-500">
                          <span className="flex items-center gap-1">
                            Visit <ExternalLink className="w-3 h-3" />
                          </span>
                          <button
                            type="button"
                            onClick={(e) => handleReport(e, item)}
                            disabled={reportedUrls.has(item.url)}
                            className="text-[10px] uppercase hover:underline disabled:opacity-50"
                          >
                            {reportedUrls.has(item.url) ? "Reported" : "Report"}
                          </button>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Similar Price History */}
              {result.relatedEntries && result.relatedEntries.length > 0 && (
                <div className="space-y-4">
                  <h3 className="font-black uppercase tracking-tight text-xl flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Similar Price History
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.relatedEntries.map((entry) => (
                      <div
                        key={entry.id}
                        className="bg-white border-2 border-brand-black p-4 shadow-brutal-sm flex justify-between items-center"
                      >
                        <div>
                          <p className="font-bold text-sm">{entry.item}</p>
                          <p className="font-mono text-xs text-gray-500 flex items-center gap-2 mt-1">
                            <MapPin className="w-3 h-3" /> {entry.location}
                            <Clock className="w-3 h-3 ml-1" />{" "}
                            {new Date(entry.timestamp).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="font-mono font-bold text-lg">
                            ₹{entry.price.toLocaleString()}
                          </span>
                          {entry.isTrusted && (
                            <div className="flex items-center justify-end gap-1 text-[10px] font-mono text-emerald-600 font-bold">
                              <CheckCircle2 className="w-3 h-3" /> Verified
                            </div>
                          )}
                        </div>
                      </div>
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
            placeholder="Ask another product..."
            className="font-mono"
          />
        </div>
      )}
    </div>
  );
}

export default function WorthIt() {
  return (
    <main className="min-h-screen bg-brand-sky/10 text-brand-black font-sans selection:bg-brand-lime selection:text-brand-black flex flex-col items-center pt-6 lg:pt-10 overflow-x-hidden">
      <Toaster position="top-right" />
      <Suspense
        fallback={
          <div className="flex-1 flex items-center justify-center p-12 font-mono text-sm uppercase">
            Loading...
          </div>
        }
      >
        <WorthItContent />
      </Suspense>
    </main>
  );
}
