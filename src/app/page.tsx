"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";

const TRENDING_CHECKS = [
  {
    badge: "New",
    badgeStyle: "bg-brand-lime text-brand-black border-brand-black",
    title: "Sony WH-1000XM5",
    subtitle: "Audio / Flagship",
    price: "$298",
    image:
      "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=800&auto=format&fit=crop",
  },
  {
    badge: null,
    badgeStyle: "",
    title: "MacBook Air M3",
    subtitle: "Laptop / 13-Inch",
    price: "$949",
    image:
      "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=800&auto=format&fit=crop",
  },
  {
    badge: "Hot",
    badgeStyle: "bg-brand-black text-brand-lime border-brand-white",
    title: "Nike Air Max",
    subtitle: "Sneakers / Limited",
    price: "$150",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop",
  },
  {
    badge: null,
    badgeStyle: "",
    title: "Keychron Q1 Pro",
    subtitle: "Mechanical / Custom",
    price: "$199",
    image:
      "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=800&auto=format&fit=crop",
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
      router.push(`/demo?q=${encodeURIComponent(query)}`);
    } else {
      router.push("/demo");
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
          <div className="p-8 md:p-16 flex flex-col justify-center lg:border-r-2 border-brand-black bg-white/85 backdrop-blur-sm lg:bg-transparent lg:backdrop-blur-none">
            <h1 className="text-5xl md:text-7xl font-black leading-[0.9] mb-12 uppercase tracking-tighter">
              Check if it&apos;s <br />
              actually{" "}
              <span className="text-stroke-black text-transparent bg-clip-text bg-brand-black">
                Worth-It
              </span>
            </h1>

            <form onSubmit={handleQuickCheck} className="space-y-6 max-w-md relative z-20">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider">
                    Product / URL
                  </label>
                  <input
                    type="text"
                    value={productQuery}
                    onChange={(e) => setProductQuery(e.target.value)}
                    placeholder="SONY WH-1000XM5"
                    className="w-full border-2 border-brand-black p-3 bg-white font-mono text-sm focus:outline-none focus:ring-4 focus:ring-brand-lime"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-wider">
                    Target Price
                  </label>
                  <input
                    type="text"
                    value={targetPrice}
                    onChange={(e) => setTargetPrice(e.target.value)}
                    placeholder="$250 MAX"
                    className="w-full border-2 border-brand-black p-3 bg-white font-mono text-sm focus:outline-none focus:ring-4 focus:ring-brand-lime"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider">
                  Context or Retailer Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="COMPARE AMAZON, BEST BUY & HISTORICAL LOWS"
                  className="w-full border-2 border-brand-black p-3 bg-white font-mono text-sm focus:outline-none focus:ring-4 focus:ring-brand-lime resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-brand-black text-brand-white py-4 font-bold uppercase tracking-widest hover:bg-brand-lime hover:text-brand-black transition-all border-2 border-brand-black shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-brutal-sm active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-center justify-center gap-2 cursor-pointer"
              >
                Run Price Check <Search className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Right: Product & Oracle Showcase */}
          <div className="relative flex items-center justify-center min-h-[420px] bg-brand-sky/30 overflow-hidden">
            <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20vw] font-black text-white opacity-40 select-none italic -rotate-12 pointer-events-none whitespace-nowrap">
              WORTH-IT
            </h2>

            <div className="relative w-full max-w-lg mx-auto transform hover:scale-105 transition-transform duration-500 p-6">
              <img
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=1000&auto=format&fit=crop"
                alt="Featured Product"
                className="w-full h-auto drop-shadow-2xl relative z-10 rotate-[-15deg] block border-2 border-brand-black"
              />

              {/* Hotspots */}
              <div className="absolute z-20 group" style={{ left: "28%", top: "38%" }}>
                <div className="w-8 h-8 bg-brand-lime rounded-full border-2 border-brand-black flex items-center justify-center font-bold cursor-pointer hover:scale-125 transition-transform shadow-md">
                  1
                </div>
                <div className="absolute left-10 top-0 w-48 bg-white border-2 border-brand-black p-2 text-xs font-bold uppercase transition-opacity duration-200 pointer-events-none opacity-0 group-hover:opacity-100">
                  Live Web Extraction
                </div>
                <div className="absolute right-full top-1/2 h-0.5 bg-brand-black transition-all duration-200 w-0 group-hover:w-8" />
              </div>

              <div className="absolute z-20 group" style={{ left: "60%", top: "25%" }}>
                <div className="w-8 h-8 bg-brand-lime rounded-full border-2 border-brand-black flex items-center justify-center font-bold cursor-pointer hover:scale-125 transition-transform shadow-md">
                  2
                </div>
                <div className="absolute left-10 top-0 w-48 bg-white border-2 border-brand-black p-2 text-xs font-bold uppercase transition-opacity duration-200 pointer-events-none opacity-0 group-hover:opacity-100">
                  Deep Retailer Drill-Down
                </div>
                <div className="absolute right-full top-1/2 h-0.5 bg-brand-black transition-all duration-200 w-0 group-hover:w-8" />
              </div>

              <div className="absolute z-20 group" style={{ left: "78%", top: "60%" }}>
                <div className="w-8 h-8 bg-brand-lime rounded-full border-2 border-brand-black flex items-center justify-center font-bold cursor-pointer hover:scale-125 transition-transform shadow-md">
                  3
                </div>
                <div className="absolute left-10 top-0 w-48 bg-white border-2 border-brand-black p-2 text-xs font-bold uppercase transition-opacity duration-200 pointer-events-none opacity-0 group-hover:opacity-100">
                  Price History
                </div>
                <div className="absolute right-full top-1/2 h-0.5 bg-brand-black transition-all duration-200 w-0 group-hover:w-8" />
              </div>

              <div className="absolute z-20 group" style={{ left: "45%", top: "80%" }}>
                <div className="w-8 h-8 bg-brand-lime rounded-full border-2 border-brand-black flex items-center justify-center font-bold cursor-pointer hover:scale-125 transition-transform shadow-md">
                  4
                </div>
                <div className="absolute left-10 top-0 w-48 bg-white border-2 border-brand-black p-2 text-xs font-bold uppercase transition-opacity duration-200 pointer-events-none opacity-0 group-hover:opacity-100">
                  Fair Value Verdict
                </div>
                <div className="absolute right-full top-1/2 h-0.5 bg-brand-black transition-all duration-200 w-0 group-hover:w-8" />
              </div>
            </div>

            {/* Floating text bubbles */}
            <div className="absolute top-10 left-10 bg-white border-2 border-brand-black p-3 max-w-[210px] shadow-brutal rotate-[-2deg] hidden md:block">
              <p className="text-xs font-mono">
                Worth-It™: checks live stores &amp; price history to spot fake discounts in seconds.
              </p>
            </div>
            <div className="absolute bottom-16 right-10 bg-white border-2 border-brand-black p-3 max-w-[210px] shadow-brutal rotate-[3deg] hidden md:block">
              <p className="text-xs font-mono">
                Anonymized market memory keeps your queries private.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trending Checks Grid */}
      <section className="py-24 px-6 border-b-2 border-brand-black bg-brand-gray/30">
        <div className="max-w-[1920px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
            <h2 className="text-4xl md:text-7xl font-black uppercase tracking-tighter leading-none">
              Trending <br />
              <span className="text-brand-lime bg-brand-black px-4 inline-block transform -rotate-2">
                Checks
              </span>
            </h2>
            <div className="flex items-center gap-4">
              <p className="font-mono text-sm max-w-xs text-right hidden md:block">
                Most queried products right now. <br />
                Real-time valuation across verified retailers.
              </p>
              <Link
                href="/demo"
                className="bg-brand-white border-2 border-brand-black px-6 py-3 font-bold uppercase text-sm hover:bg-brand-lime transition-colors shadow-brutal"
              >
                View All
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRENDING_CHECKS.map((item) => (
              <div key={item.title} className="group">
                <div className="relative bg-white border-2 border-brand-black mb-4 overflow-hidden aspect-[4/5] shadow-brutal group-hover:shadow-brutal-lg group-hover:-translate-y-1 transition-all duration-300">
                  {item.badge && (
                    <span
                      className={`absolute top-3 left-3 border-2 px-2 py-1 text-xs font-bold z-10 uppercase tracking-widest ${item.badgeStyle}`}
                    >
                      {item.badge}
                    </span>
                  )}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <Link
                    href={`/demo?q=${encodeURIComponent(item.title)}`}
                    className="absolute bottom-0 left-0 w-full bg-brand-black text-white py-4 font-bold uppercase translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex items-center justify-center gap-2 hover:bg-brand-lime hover:text-brand-black border-t-2 border-brand-black"
                  >
                    Check Price <Search className="w-4 h-4" />
                  </Link>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold uppercase text-xl leading-tight group-hover:text-brand-lime bg-brand-black text-white px-1 inline-block transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-500 font-mono mt-1 uppercase">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="font-mono font-bold text-lg border-b-2 border-brand-lime">
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Dark Process Section */}
      <section className="bg-brand-black text-brand-white py-24 px-6 border-b-2 border-brand-black overflow-hidden relative">
        <div
          className="absolute inset-0 z-0 opacity-10"
          style={{
            backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-24">
            <p className="text-brand-lime font-mono uppercase tracking-widest mb-4">
              /// Brutal Accuracy
            </p>
            <h2 className="text-5xl md:text-8xl font-black uppercase italic tracking-tighter text-transparent text-stroke-white">
              The Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16 relative">
            <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-brand-lime border-y border-white -z-10 bg-[linear-gradient(90deg,_transparent_50%,_rgba(0,0,0,1)_50%)] bg-[length:20px_20px]" />

            <div className="relative group">
              <div className="w-24 h-24 bg-brand-lime border-4 border-white text-brand-black flex items-center justify-center text-4xl font-black rounded-full mx-auto mb-8 shadow-[8px_8px_0px_0px_rgba(255,255,255,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all">
                1
              </div>
              <h3 className="text-3xl font-black uppercase text-center mb-4 italic">
                Paste Product
              </h3>
              <p className="text-center font-mono text-gray-400 text-sm leading-relaxed px-4">
                Drop any product name or retailer URL. Our parser normalizes specs,
                variants, and regional currency instantly.
              </p>
            </div>

            <div className="relative group">
              <div className="w-24 h-24 bg-brand-black border-4 border-white text-brand-lime flex items-center justify-center text-4xl font-black rounded-full mx-auto mb-8 shadow-[8px_8px_0px_0px_rgba(210,248,0,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all">
                2
              </div>
              <h3 className="text-3xl font-black uppercase text-center mb-4 italic">
                Compare Stores
              </h3>
              <p className="text-center font-mono text-gray-400 text-sm leading-relaxed px-4">
                We scan live online stores and past price drops to find the real market rate.
              </p>
            </div>

            <div className="relative group">
              <div className="w-24 h-24 bg-brand-white border-4 border-brand-lime text-brand-black flex items-center justify-center text-4xl font-black rounded-full mx-auto mb-8 shadow-[8px_8px_0px_0px_rgba(100,100,100,1)] group-hover:translate-x-1 group-hover:translate-y-1 group-hover:shadow-none transition-all">
                3
              </div>
              <h3 className="text-3xl font-black uppercase text-center mb-4 italic">
                Get Verdict
              </h3>
              <p className="text-center font-mono text-gray-400 text-sm leading-relaxed px-4">
                See the true market price, confidence score, and whether it&apos;s
                actually worth buying today.
              </p>
            </div>
          </div>

          <div className="text-center mt-20">
            <Link
              href="/demo"
              className="inline-block bg-brand-lime text-brand-black px-12 py-5 font-black uppercase tracking-widest text-lg hover:bg-white transition-colors border-2 border-white shadow-[8px_8px_0px_0px_#ffffff]"
            >
              Start Price Check
            </Link>
          </div>
        </div>
      </section>

      {/* Section 4: Lime Contact / Collage Section */}
      <section className="relative bg-brand-lime min-h-screen border-b-2 border-brand-black overflow-hidden p-4 md:p-12">
        <div className="absolute right-0 top-0 h-full w-12 bg-white/50 border-l-2 border-brand-black hidden xl:flex items-center justify-center z-0">
          <span className="writing-vertical-rl rotate-180 font-bold tracking-widest text-xs opacity-50 whitespace-nowrap">
            WORTH-IT PRICE INTELLIGENCE • WORTH-IT PRICE INTELLIGENCE • WORTH-IT PRICE INTELLIGENCE
          </span>
        </div>

        <svg
          className="absolute right-20 bottom-0 w-48 h-full z-0 opacity-20 pointer-events-none"
          viewBox="0 0 100 400"
          preserveAspectRatio="none"
        >
          <path
            d="M50,0 Q60,50 40,100 T60,200 T40,300 T60,400"
            stroke="black"
            strokeWidth="10"
            fill="none"
          />
          <path
            d="M50,0 Q60,50 40,100 T60,200 T40,300 T60,400"
            stroke="white"
            strokeWidth="2"
            fill="none"
          />
        </svg>

        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10">
          {/* Left Text Block */}
          <div className="md:col-span-5 flex flex-col justify-center space-y-6 pt-12">
            <div className="uppercase font-bold text-xs tracking-widest border-b border-brand-black w-fit pb-1">
              Market Memory
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase leading-none tracking-tighter">
              Stay Tuned <br /> To Market <br /> Drops &amp; Alerts
            </h2>
            <p className="text-sm md:text-base font-mono leading-relaxed max-w-md">
              Retailers inflate MSRPs before every sale. Worth-It aggregates
              real-time web context and crowdsourced memory to expose the
              mathematical truth behind every price tag.
            </p>

            <Link
              href="/demo"
              className="w-fit bg-brand-white px-8 py-3 border-2 border-brand-black font-bold uppercase text-sm shadow-brutal hover:bg-brand-black hover:text-brand-white transition-colors flex items-center gap-2"
            >
              Check a Price <ArrowRight className="w-4 h-4" />
            </Link>

            <div className="relative mt-12 w-full max-w-sm">
              <div className="absolute -top-6 -left-6 text-4xl">⚡</div>
              <img
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=800&auto=format&fit=crop"
                alt="Retail Analysis"
                className="w-full h-[360px] object-cover border-2 border-brand-black shadow-brutal-lg grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>

          {/* Right Collage Block */}
          <div className="md:col-span-7 relative h-full min-h-[720px] hidden md:block">
            <div className="absolute top-0 right-0 md:right-10 w-64 md:w-80 bg-white p-4 pb-12 border-2 border-brand-black shadow-brutal-lg rotate-3 hover:rotate-0 transition-all z-20 hover:z-50">
              <div className="flex justify-between text-[10px] font-bold uppercase mb-2">
                <span>Worth-It</span>
                <span>Verified 2026</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=800&auto=format&fit=crop"
                alt="Watch"
                className="w-full aspect-[4/5] object-cover border border-brand-gray"
              />
            </div>

            <div className="absolute top-[280px] left-0 md:left-10 w-56 bg-white p-3 pb-8 border-2 border-brand-black shadow-brutal-lg -rotate-6 hover:rotate-0 transition-all z-30 hover:z-50">
              <div className="flex justify-between text-[10px] font-bold uppercase mb-2">
                <span>Worth-It</span>
                <span>-24% Drop</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=800&auto=format&fit=crop"
                alt="Headphones"
                className="w-full aspect-square object-cover"
              />
            </div>

            <div className="absolute bottom-16 left-10 md:left-32 w-60 bg-white p-3 pb-8 border-2 border-brand-black shadow-brutal-lg rotate-2 hover:rotate-0 transition-all z-10 hover:z-50">
              <div className="flex justify-between text-[10px] font-bold uppercase mb-2">
                <span>Worth-It</span>
                <span>Fair Value</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?q=80&w=800&auto=format&fit=crop"
                alt="Camera"
                className="w-full aspect-square object-cover"
              />
            </div>

            <div className="absolute bottom-0 right-0 md:right-20 w-64 bg-white p-3 pb-8 border-2 border-brand-black shadow-brutal-lg -rotate-3 hover:rotate-0 transition-all z-20 hover:z-50">
              <div className="flex justify-between text-[10px] font-bold uppercase mb-2">
                <span>Worth-It</span>
                <span>Price Low</span>
              </div>
              <img
                src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?q=80&w=800&auto=format&fit=crop"
                alt="Sunglasses"
                className="w-full aspect-square object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
