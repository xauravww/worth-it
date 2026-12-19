"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

const TRENDING_CHECKS = [
  {
    badge: "Hot",
    badgeStyle: "bg-brand-lime text-brand-black border-brand-black",
    title: "React Developer 3 yrs",
    role: "React Developer",
    meta: "3 yrs / Frontend / Bengaluru",
    price: "₹16.5 LPA",
    rangeLabel: "13-22 LPA",
    barLeft: 26,
    barWidth: 50,
    medianPos: 48,
    skills: ["React", "Next.js", "TypeScript"],
  },
  {
    badge: null,
    badgeStyle: "",
    title: "Product Manager 5 yrs",
    role: "Product Manager",
    meta: "5 yrs / Product / Mumbai",
    price: "₹28 LPA",
    rangeLabel: "22-36 LPA",
    barLeft: 32,
    barWidth: 46,
    medianPos: 54,
    skills: ["Strategy", "SQL", "Analytics"],
  },
  {
    badge: "New",
    badgeStyle: "bg-brand-black text-brand-lime border-brand-black",
    title: "Backend Engineer 2 yrs",
    role: "Backend Engineer",
    meta: "2 yrs / Node & Go / Gurugram",
    price: "₹18 LPA",
    rangeLabel: "14-24 LPA",
    barLeft: 24,
    barWidth: 48,
    medianPos: 45,
    skills: ["Node.js", "Go", "PostgreSQL"],
  },
  {
    badge: null,
    badgeStyle: "",
    title: "Data Analyst 1 yr",
    role: "Data Analyst",
    meta: "1 yr / SQL & Python / Pune",
    price: "₹9.5 LPA",
    rangeLabel: "7-12 LPA",
    barLeft: 22,
    barWidth: 44,
    medianPos: 46,
    skills: ["SQL", "Python", "BI"],
  },
];

export default function LandingPage() {
  const router = useRouter();
  const [productQuery, setProductQuery] = useState("");
  const [targetPrice, setTargetPrice] = useState("");
  const [notes, setNotes] = useState("");

  const handleQuickCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const parts = [
      productQuery.trim(),
      targetPrice.trim() ? `at ${targetPrice.trim()}` : "",
      notes.trim(),
    ].filter(Boolean);
    const query = parts.join(" ");
    if (query) {
      router.push(`/salary?q=${encodeURIComponent(query)}`);
    } else {
      router.push("/salary");
    }
  };

  return (
    <main className="bg-brand-white text-brand-black">
      {/* Section 1: Split Hero */}
      <section className="relative border-b-2 border-brand-black overflow-hidden">
        <div
          className="absolute inset-0 z-0 opacity-40 pointer-events-none"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1594492215849-f554425dd943?q=80&w=2000&auto=format&fit=crop')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />

        <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-2 min-h-[600px] relative z-10">
          {/* Left: Quick Price Check Form */}
          <div className="p-8 md:p-16 flex flex-col justify-center lg:border-r-2 border-brand-black bg-brand-white/95">
            <span className="inline-flex items-center gap-2 w-fit bg-brand-lime border-2 border-brand-black px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider shadow-brutal-sm mb-6">
              Thousands of Live ATS Roles
            </span>
            <h1 className="text-5xl md:text-7xl font-black leading-[0.94] mb-10 uppercase tracking-tight">
              Check if it&apos;s <br />
              actually{" "}
              <span className="inline-block bg-brand-lime px-2 border-2 border-brand-black shadow-brutal-sm mt-1">
                Worth-It
              </span>
            </h1>

            <form onSubmit={handleQuickCheck} className="space-y-5 max-w-md relative z-20">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider">
                    Role &amp; Experience
                  </label>
                  <input
                    type="text"
                    value={productQuery}
                    onChange={(e) => setProductQuery(e.target.value)}
                    placeholder="React Dev 3 yrs"
                    className="w-full border-2 border-brand-black p-3 bg-white font-mono text-sm focus:outline-none focus:ring-4 focus:ring-brand-lime"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-bold uppercase tracking-wider">
                    Current CTC
                  </label>
                  <input
                    type="text"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    placeholder="14 LPA"
                    className="w-full border-2 border-brand-black p-3 bg-white font-mono text-sm focus:outline-none focus:ring-4 focus:ring-brand-lime"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold uppercase tracking-wider">
                  City or Skills
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Bengaluru, Next.js, TypeScript"
                  className="w-full border-2 border-brand-black p-3 bg-white font-mono text-sm focus:outline-none focus:ring-4 focus:ring-brand-lime"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-black text-brand-white py-4 font-bold uppercase tracking-widest hover:bg-brand-lime hover:text-brand-black transition-all border-2 border-brand-black shadow-[4px_4px_0px_0px_#111111] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#111111] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-center justify-center gap-2 cursor-pointer"
              >
                Check My CTC <Search className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right: Live Sample CTC Verdict Preview */}
          <div className="relative flex items-center justify-center min-h-[460px] bg-brand-sky/70 p-6 md:p-12 overflow-hidden">
            <div
              className="absolute inset-0 opacity-20 pointer-events-none"
              style={{
                backgroundImage: "radial-gradient(#111111 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
            />

            <div className="relative z-10 w-full max-w-md bg-white border-2 border-brand-black shadow-brutal-lg">
              <div className="flex items-center justify-between px-5 py-3 bg-brand-black text-brand-white border-b-2 border-brand-black">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-lime">
                  Sample Benchmark
                </span>
                <span className="font-mono text-[10px] uppercase text-gray-300">
                  Bengaluru / 2026
                </span>
              </div>

              <div className="p-6 space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-black text-xl uppercase leading-tight">
                      React Developer
                    </h3>
                    <p className="font-mono text-xs text-gray-600 mt-1">
                      3 yrs exp / Frontend / Next.js
                    </p>
                  </div>
                  <span className="shrink-0 bg-brand-lime border-2 border-brand-black px-2.5 py-1 font-mono text-[11px] font-bold uppercase">
                    Below Band
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="border-2 border-brand-black bg-brand-white p-3">
                    <div className="font-mono text-[10px] uppercase text-gray-500">
                      Your CTC
                    </div>
                    <div className="font-black text-2xl mt-0.5">14 LPA</div>
                  </div>
                  <div className="border-2 border-brand-black bg-brand-lime/30 p-3">
                    <div className="font-mono text-[10px] uppercase text-gray-700">
                      Fair Range
                    </div>
                    <div className="font-black text-2xl mt-0.5">17-24 LPA</div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between font-mono text-[10px] uppercase text-gray-500 mb-1.5">
                    <span>12 LPA</span>
                    <span className="font-bold text-brand-black">Market Median: 20 LPA</span>
                    <span>28 LPA</span>
                  </div>
                  <div className="relative h-4 w-full bg-brand-gray border-2 border-brand-black">
                    <div
                      className="h-full bg-brand-lime border-r-2 border-brand-black"
                      style={{ marginLeft: "31%", width: "44%" }}
                    />
                    <div
                      className="absolute -top-1.5 w-3 h-6 bg-brand-black border border-white"
                      style={{ left: "12%" }}
                      title="Your CTC: 14 LPA"
                    />
                  </div>
                  <p className="font-mono text-xs text-gray-700 mt-2">
                    Roughly <span className="font-bold text-brand-black">3 to 6 LPA below</span> comparable offers.
                  </p>
                </div>

                <div className="pt-3 border-t-2 border-brand-black/15 space-y-2">
                  <div className="font-mono text-[10px] font-bold uppercase text-gray-500">
                    Matching Live Openings
                  </div>
                  <Link
                    href="/jobs"
                    className="flex items-center justify-between p-2.5 border-2 border-brand-black bg-brand-white hover:bg-brand-lime transition-colors"
                  >
                    <div>
                      <div className="text-xs font-bold uppercase">Frontend Engineer II</div>
                      <div className="font-mono text-[10px] text-gray-600">Direct ATS / Bengaluru</div>
                    </div>
                    <span className="font-mono text-xs font-bold">18-25 LPA</span>
                  </Link>
                  <Link
                    href="/jobs"
                    className="flex items-center justify-between p-2.5 border-2 border-brand-black bg-brand-white hover:bg-brand-lime transition-colors"
                  >
                    <div>
                      <div className="text-xs font-bold uppercase">React / Next.js Dev</div>
                      <div className="font-mono text-[10px] text-gray-600">Direct ATS / Remote</div>
                    </div>
                    <span className="font-mono text-xs font-bold">16-22 LPA</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Popular Roles Benchmark Grid */}
      <section className="py-20 md:py-24 px-6 border-b-2 border-brand-black bg-brand-gray/45">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-5">
            <div>
              <span className="inline-block bg-brand-white border-2 border-brand-black px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider shadow-brutal-sm mb-4">
                Benchmarks
              </span>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none">
                Popular{" "}
                <span className="inline-block bg-brand-lime px-2.5 border-2 border-brand-black shadow-brutal-sm">
                  Roles
                </span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <p className="font-mono text-xs md:text-sm text-gray-600 max-w-xs md:text-right">
                Most checked Indian tech roles. Compare median pay before you apply or negotiate.
              </p>
              <Link
                href="/jobs"
                className="bg-brand-white border-2 border-brand-black px-5 py-3 font-bold uppercase text-xs tracking-wider hover:bg-brand-lime transition-colors shadow-brutal-sm whitespace-nowrap"
              >
                View All Jobs
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRENDING_CHECKS.map((item) => (
              <div
                key={item.title}
                className="bg-white border-2 border-brand-black shadow-brutal flex flex-col justify-between hover:-translate-y-1 hover:shadow-brutal-lg transition-all duration-200"
              >
                <div className="p-5 space-y-4">
                  <div className="flex items-start justify-between gap-2 min-h-[26px]">
                    <span className="font-mono text-[10px] font-bold uppercase text-gray-500">
                      Median CTC
                    </span>
                    {item.badge && (
                      <span
                        className={`border-2 px-2 py-0.5 text-[10px] font-mono font-bold uppercase tracking-wider ${item.badgeStyle}`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="text-3xl font-black tracking-tight text-brand-black">
                      {item.price}
                    </div>
                    <h3 className="font-black uppercase text-base mt-2 leading-tight">
                      {item.role}
                    </h3>
                    <p className="font-mono text-[11px] text-gray-600 mt-1">
                      {item.meta}
                    </p>
                  </div>

                  <div className="pt-1 space-y-1.5">
                    <div className="flex justify-between font-mono text-[10px] uppercase text-gray-500">
                      <span>Typical Range</span>
                      <span className="font-bold text-brand-black">{item.rangeLabel}</span>
                    </div>
                    <div className="relative h-3 w-full bg-brand-gray border-2 border-brand-black">
                      <div
                        className="h-full bg-brand-lime"
                        style={{ marginLeft: `${item.barLeft}%`, width: `${item.barWidth}%` }}
                      />
                      <div
                        className="absolute -top-1 w-1.5 h-5 bg-brand-black"
                        style={{ left: `${item.medianPos}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.skills.map((skill) => (
                      <span
                        key={skill}
                        className="border border-brand-black/30 bg-brand-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase text-gray-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/salary?q=${encodeURIComponent(item.title)}`}
                  className="w-full bg-brand-black text-brand-white py-3 px-4 font-bold uppercase text-xs tracking-wider flex items-center justify-between hover:bg-brand-lime hover:text-brand-black transition-colors border-t-2 border-brand-black"
                >
                  Check CTC <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: How It Works */}
      <section className="bg-brand-black text-brand-white py-20 md:py-24 px-6 border-b-2 border-brand-black overflow-hidden relative">
        <div
          className="absolute inset-0 z-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div>
              <span className="inline-block bg-brand-lime text-brand-black px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider mb-4">
                How It Works
              </span>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight leading-none">
                Three steps to <br />
                your fair number
              </h2>
            </div>
            <p className="font-mono text-sm text-gray-400 max-w-sm">
              No sign-up or resume upload required. Check your offer against live openings in under a minute.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white/5 border-2 border-white/20 p-6 flex flex-col justify-between hover:border-brand-lime transition-colors">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="w-11 h-11 bg-brand-lime text-brand-black border-2 border-brand-lime flex items-center justify-center font-mono font-black text-lg">
                    01
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                    Input
                  </span>
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-3">
                  Enter Role &amp; CTC
                </h3>
                <p className="font-mono text-gray-300 text-sm leading-relaxed">
                  Add your job title, years of experience, city, and current or offered CTC.
                </p>
              </div>
              <div className="mt-6 border border-white/20 bg-black/40 px-3 py-2 font-mono text-xs text-brand-lime truncate">
                React Dev, 3 yrs, Bengaluru, 14 LPA
              </div>
            </div>

            <div className="bg-white/5 border-2 border-white/20 p-6 flex flex-col justify-between hover:border-brand-lime transition-colors">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="w-11 h-11 bg-brand-lime text-brand-black border-2 border-brand-lime flex items-center justify-center font-mono font-black text-lg">
                    02
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                    Benchmark
                  </span>
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-3">
                  Scan Live Jobs
                </h3>
                <p className="font-mono text-gray-300 text-sm leading-relaxed">
                  We match your profile against thousands of direct ATS roles and live salary search data.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-1.5">
                {["Greenhouse", "Ashby", "Lever", "Workday"].map((ats) => (
                  <span
                    key={ats}
                    className="border border-white/25 bg-black/40 px-2 py-1 font-mono text-[10px] uppercase text-gray-200"
                  >
                    {ats}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-white/5 border-2 border-white/20 p-6 flex flex-col justify-between hover:border-brand-lime transition-colors">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="w-11 h-11 bg-brand-lime text-brand-black border-2 border-brand-lime flex items-center justify-center font-mono font-black text-lg">
                    03
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-gray-400">
                    Verdict
                  </span>
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-3">
                  Know Your Worth
                </h3>
                <p className="font-mono text-gray-300 text-sm leading-relaxed">
                  See the typical market band, median pay, and open roles paying above your offer.
                </p>
              </div>
              <div className="mt-6 space-y-1.5">
                <div className="flex justify-between font-mono text-[10px] uppercase text-gray-400">
                  <span>14 LPA</span>
                  <span className="text-brand-lime font-bold">17-24 LPA Band</span>
                </div>
                <div className="relative h-3 bg-white/10 border border-white/25">
                  <div
                    className="h-full bg-brand-lime"
                    style={{ marginLeft: "30%", width: "45%" }}
                  />
                  <div
                    className="absolute -top-1 w-2 h-5 bg-white"
                    style={{ left: "14%" }}
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Link
              href="/salary"
              className="inline-flex items-center gap-2 bg-brand-lime text-brand-black px-8 py-4 font-black uppercase tracking-wider text-sm hover:bg-white transition-colors border-2 border-brand-lime hover:border-white shadow-[4px_4px_0px_0px_#ffffff]"
            >
              Check My CTC <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-2 bg-transparent text-brand-white px-8 py-4 font-bold uppercase tracking-wider text-sm border-2 border-white/40 hover:border-brand-lime hover:text-brand-lime transition-colors"
            >
              Browse Open Jobs
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Pay Transparency */}
      <section className="relative bg-brand-lime py-20 md:py-24 px-6 border-b-2 border-brand-black">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-5 space-y-6">
            <span className="inline-block border-2 border-brand-black bg-brand-white px-3 py-1 font-mono font-bold text-xs uppercase tracking-wider shadow-brutal-sm">
              Pay Transparency
            </span>
            <h2 className="text-4xl md:text-6xl font-black uppercase leading-[0.95] tracking-tight text-brand-black">
              Know your <br />
              market worth <br />
              before negotiating
            </h2>
            <p className="text-sm md:text-base font-mono leading-relaxed text-brand-black/85 max-w-md">
              Companies already know the salary band for every role. Worth-It checks your CTC against live Indian and global tech openings so you can negotiate with real numbers.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/salary"
                className="bg-brand-black text-brand-white px-7 py-3.5 border-2 border-brand-black font-bold uppercase text-sm shadow-[4px_4px_0px_0px_#FAF9F5] hover:bg-brand-white hover:text-brand-black transition-colors inline-flex items-center gap-2"
              >
                Check My CTC <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/docs"
                className="bg-brand-white text-brand-black px-7 py-3.5 border-2 border-brand-black font-bold uppercase text-sm shadow-brutal-sm hover:bg-brand-black hover:text-brand-white transition-colors inline-flex items-center gap-2"
              >
                API Docs
              </Link>
            </div>
          </div>

          {/* Right Structured Data Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-brand-white border-2 border-brand-black p-6 shadow-brutal">
              <div className="font-mono text-[11px] font-bold uppercase text-gray-500 mb-2">
                Direct ATS Index
              </div>
              <div className="text-4xl font-black tracking-tight text-brand-black">
                Thousands
              </div>
              <p className="font-mono text-xs text-gray-700 mt-2 leading-relaxed">
                Active job roles synced daily from company career boards, not stale reposts.
              </p>
            </div>

            <div className="bg-brand-white border-2 border-brand-black p-6 shadow-brutal">
              <div className="font-mono text-[11px] font-bold uppercase text-gray-500 mb-2">
                Supported Platforms
              </div>
              <div className="text-4xl font-black tracking-tight text-brand-black">
                6 Feeds
              </div>
              <p className="font-mono text-xs text-gray-700 mt-2 leading-relaxed">
                Greenhouse, Ashby, Lever, SmartRecruiters, Rippling, and Workday.
              </p>
            </div>

            <div className="bg-brand-white border-2 border-brand-black p-6 shadow-brutal">
              <div className="font-mono text-[11px] font-bold uppercase text-gray-500 mb-2">
                Privacy First
              </div>
              <div className="text-4xl font-black tracking-tight text-brand-black">
                No Login
              </div>
              <p className="font-mono text-xs text-gray-700 mt-2 leading-relaxed">
                Benchmark offers immediately with zero account creation or inbox clutter.
              </p>
            </div>

            <div className="bg-brand-black text-brand-white border-2 border-brand-black p-6 shadow-brutal">
              <div className="font-mono text-[11px] font-bold uppercase text-brand-lime mb-2">
                Coverage
              </div>
              <div className="text-4xl font-black tracking-tight text-brand-white">
                India + Global
              </div>
              <p className="font-mono text-xs text-gray-300 mt-2 leading-relaxed">
                Compare Bengaluru, Mumbai, Pune, and Gurugram LPA bands alongside remote roles.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
