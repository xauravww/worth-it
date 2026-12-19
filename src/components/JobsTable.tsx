"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ExternalLink, Filter, Search } from "lucide-react";
import type { ATSJob } from "@/lib/atsScraper";

export default function JobsTable({
  jobs: initialJobs,
  initialTotal,
}: {
  jobs: ATSJob[];
  initialTotal?: number;
}) {
  const [jobs, setJobs] = useState<ATSJob[]>(initialJobs);
  const [total, setTotal] = useState<number>(initialTotal ?? initialJobs.length);
  const [showFilter, setShowFilter] = useState(false);
  const [query, setQuery] = useState("");
  const [cityFilter, setCityFilter] = useState("all");
  const [levelFilter, setLevelFilter] = useState("all");
  const [loadingMore, setLoadingMore] = useState(false);
  const sentinelRef = useRef<HTMLTableRowElement>(null);

  const hasMore = jobs.length < total;
  const visibleJobs = jobs;

  useEffect(() => {
    const timer = setTimeout(async () => {
      if (!query && cityFilter === "all" && levelFilter === "all") {
        setJobs(initialJobs);
        setTotal(initialTotal ?? initialJobs.length);
        return;
      }
      setLoadingMore(true);
      try {
        const res = await fetch(
          `/api/jobs?q=${encodeURIComponent(query)}&city=${encodeURIComponent(cityFilter)}&level=${encodeURIComponent(levelFilter)}&offset=0&limit=30`
        );
        const data = await res.json();
        setJobs(data.jobs || []);
        setTotal(data.total || 0);
      } finally {
        setLoadingMore(false);
      }
    }, 250);
    return () => clearTimeout(timer);
  }, [query, cityFilter, levelFilter, initialJobs, initialTotal]);

  useEffect(() => {
    if (!hasMore || loadingMore || !sentinelRef.current) return;
    const observer = new IntersectionObserver(
      async (entries) => {
        if (entries[0].isIntersecting) {
          setLoadingMore(true);
          try {
            const res = await fetch(
              `/api/jobs?q=${encodeURIComponent(query)}&city=${encodeURIComponent(cityFilter)}&level=${encodeURIComponent(levelFilter)}&offset=${jobs.length}&limit=30`
            );
            const data = await res.json();
            if (data.jobs?.length) {
              setJobs((prev) => [...prev, ...data.jobs]);
              setTotal(data.total || total);
            }
          } finally {
            setLoadingMore(false);
          }
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore, loadingMore, jobs.length, query, cityFilter, levelFilter, total]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-black/60" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search role, company, or skill..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border-2 border-brand-black text-sm font-mono focus:outline-none focus:ring-4 focus:ring-brand-lime placeholder:text-gray-400 shadow-brutal-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {[
            { label: "All", city: "all", level: "all" },
            { label: "Bengaluru", city: "bengaluru", level: levelFilter },
            { label: "Mumbai", city: "mumbai", level: levelFilter },
            { label: "Remote", city: "remote", level: levelFilter },
            { label: "Senior", city: cityFilter, level: "senior" },
          ].map((chip) => {
            const active =
              chip.label === "All"
                ? cityFilter === "all" && levelFilter === "all" && !query
                : chip.label === "Senior"
                  ? levelFilter === "senior"
                  : cityFilter === chip.city;
            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => {
                  if (chip.label === "All") {
                    setQuery("");
                    setCityFilter("all");
                    setLevelFilter("all");
                  } else if (chip.label === "Senior") {
                    setLevelFilter((prev) => (prev === "senior" ? "all" : "senior"));
                  } else {
                    setCityFilter((prev) => (prev === chip.city ? "all" : chip.city));
                  }
                }}
                className={`px-3 py-2 border-2 border-brand-black font-mono text-xs font-bold uppercase transition-colors cursor-pointer ${
                  active
                    ? "bg-brand-lime text-brand-black shadow-brutal-sm"
                    : "bg-white text-brand-black hover:bg-brand-lime/40"
                }`}
              >
                {chip.label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setShowFilter((prev) => !prev)}
            className={`flex items-center gap-1.5 px-3.5 py-2 border-2 border-brand-black font-bold uppercase tracking-wider text-xs transition-all cursor-pointer ${
              showFilter
                ? "bg-brand-black text-brand-lime"
                : "bg-white text-brand-black hover:bg-brand-lime"
            }`}
          >
            <Filter className="w-3.5 h-3.5" /> More
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <span className="font-mono text-xs font-bold uppercase text-gray-600">
          Showing {visibleJobs.length} of {total.toLocaleString()} roles
        </span>
      </div>

      <div className="bg-white border-2 border-brand-black shadow-brutal-lg">
        {showFilter && (
          <div className="p-4 border-b-2 border-brand-black bg-brand-gray/60 flex flex-col sm:flex-row gap-3">
            <select
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              className="px-4 py-2.5 bg-white border-2 border-brand-black text-xs font-mono font-bold uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-brand-lime cursor-pointer"
            >
              <option value="all">ALL CITIES</option>
              <option value="bengaluru">BENGALURU</option>
              <option value="mumbai">MUMBAI</option>
              <option value="hyderabad">HYDERABAD</option>
              <option value="pune">PUNE</option>
              <option value="gurugram">GURUGRAM</option>
              <option value="remote">REMOTE</option>
            </select>
            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              className="px-4 py-2.5 bg-white border-2 border-brand-black text-xs font-mono font-bold uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-brand-lime cursor-pointer"
            >
              <option value="all">ALL LEVELS</option>
              <option value="intern">INTERN</option>
              <option value="entry">MID / ENTRY</option>
              <option value="senior">SENIOR / LEAD</option>
            </select>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-brand-black text-brand-lime border-b-2 border-brand-black">
                <th className="px-6 py-4 text-xs font-mono font-bold uppercase tracking-widest">
                  Role &amp; Company
                </th>
                <th className="px-6 py-4 text-xs font-mono font-bold uppercase tracking-widest">
                  Location
                </th>
                <th className="px-6 py-4 text-xs font-mono font-bold uppercase tracking-widest">
                  CTC
                </th>
                <th className="px-6 py-4 text-xs font-mono font-bold uppercase tracking-widest text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-brand-black/10">
              {visibleJobs.map((job) => (
                <tr key={job.id} className="hover:bg-brand-lime/20 transition-colors">
                  <td className="px-6 py-4 max-w-sm">
                    <div className="font-bold text-sm uppercase tracking-tight truncate">
                      {job.title}
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="px-2 py-0.5 bg-brand-lime border border-brand-black font-mono text-[10px] font-bold uppercase">
                        {job.company}
                      </span>
                      <span className="font-mono text-[10px] uppercase text-gray-500">
                        {job.ats}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 max-w-[180px] font-mono text-xs text-gray-600 truncate">
                    {job.location}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block px-2.5 py-1 border font-mono text-[11px] font-bold whitespace-nowrap ${
                        job.salary
                          ? "bg-brand-lime/35 border-brand-black text-brand-black"
                          : "bg-brand-gray/70 border-brand-black/30 text-gray-500 uppercase text-[10px]"
                      }`}
                    >
                      {job.salary || "Not Disclosed"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <a
                        href={job.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 border-2 border-brand-black text-brand-black hover:bg-brand-lime transition-all shadow-brutal-sm"
                        title="Apply"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                      <Link
                        href={`/salary?q=${encodeURIComponent(
                          job.salary ? `${job.title} at ${job.salary}` : job.title
                        )}`}
                        className="px-3 py-2 bg-brand-black text-brand-white border-2 border-brand-black font-bold uppercase text-[10px] tracking-wider hover:bg-brand-lime hover:text-brand-black transition-colors shadow-brutal-sm whitespace-nowrap"
                      >
                        Verify CTC
                      </Link>
                    </div>
                  </td>
                </tr>
              ))}
              {visibleJobs.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-16 text-center font-mono text-xs uppercase text-gray-500">
                    No matching jobs found.
                  </td>
                </tr>
              )}
              {hasMore && (
                <tr ref={sentinelRef}>
                  <td colSpan={4} className="px-6 py-4 text-center font-mono text-xs uppercase text-gray-500">
                    Loading more jobs...
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
