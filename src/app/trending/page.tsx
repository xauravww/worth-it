export const revalidate = 3600;

import Link from "next/link";
import { ArrowRight, ExternalLink, Flame } from "lucide-react";
import { performWebSearch } from "@/lib/searchService";
import DealImage from "@/components/DealImage";

interface LiveDeal {
  title: string;
  url: string;
  source: string;
  price: string | null;
  image: string | null;
}

const RSS_FEEDS = [
  { url: "https://www.smartprix.com/bytes/feed/", source: "smartprix.com" },
  { url: "https://www.mysmartprice.com/gear/feed/", source: "mysmartprice.com" },
  { url: "https://beebom.com/feed/", source: "beebom.com" },
  { url: "https://www.fonearena.com/blog/feed", source: "fonearena.com" },
];

async function getLiveTrendingDeals(): Promise<LiveDeal[]> {
  try {
    const responses = await Promise.allSettled(
      RSS_FEEDS.map(async (feed) => {
        const res = await fetch(feed.url, {
          next: { revalidate: 3600 },
          headers: { "User-Agent": "Mozilla/5.0" },
          signal: AbortSignal.timeout(5000),
        });
        if (!res.ok) return [] as LiveDeal[];
        const xml = await res.text();
        const items = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 20);
        return items
          .map((m) => {
            const block = m[1];
            const rawTitle = (
              block.match(/<title>(?:<!\[CDATA\[)?([\s\S]*?)(?:\]\]>)?<\/title>/)?.[1] || "Deal"
            ).trim();
            const title = rawTitle
              .replace(/&#8217;|&#039;/g, "'")
              .replace(/&#8211;|&#8212;/g, "-")
              .replace(/&amp;/g, "&");
            const url = (block.match(/<link>([\s\S]*?)<\/link>/)?.[1] || "#").trim();
            const img =
              block.match(/<media:content[^>]+url="([^"]+)"/)?.[1] ||
              block.match(/<img[^>]+src="([^"]+)"/)?.[1] ||
              null;
            const priceMatch = block.match(
              /(?:₹|\bRs\.?)\s?[\d,]{3,}(?:\.\d{1,2})?(?:\s*(?:lakh|lakhs|lac|lacs|crore|crores|cr|k))?/i
            );
            return {
              title,
              url,
              source: feed.source,
              price: priceMatch ? priceMatch[0].replace(/\s+/g, "").replace(/,+$/, "") : null,
              image: img,
            };
          })
          .filter((d: LiveDeal) => d.price !== null);
      })
    );

    const combined = responses
      .filter((r): r is PromiseFulfilledResult<LiveDeal[]> => r.status === "fulfilled")
      .flatMap((r) => r.value)
      .slice(0, 18);

    if (combined.length > 0) return combined;
  } catch {
    // Fallback to searchService
  }

  try {
    const results = await performWebSearch("best electronics deals India today");
    return results.slice(0, 12).map((r) => {
      const text = `${r.title} ${r.body}`;
      const priceMatch = text.match(/₹\s?[\d,]+(?:\.\d{1,2})?/);
      let source = "store";
      try {
        source = new URL(r.href).hostname.replace(/^www\./, "");
      } catch {
        // ignore
      }
      return {
        title: r.title || "Deal",
        url: r.href || "#",
        source,
        price: priceMatch ? priceMatch[0].replace(/\s+/g, "") : null,
        image: null,
      };
    });
  } catch {
    return [];
  }
}

export default async function TrendingPage() {
  const deals = await getLiveTrendingDeals();

  return (
    <main className="bg-brand-white text-brand-black font-sans selection:bg-brand-lime selection:text-brand-black min-h-[calc(100vh-8rem)]">
      {/* Hero */}
      <section className="border-b-2 border-brand-black bg-brand-sky/30 py-14 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-2 bg-brand-lime border-2 border-brand-black px-3 py-1 font-mono font-bold uppercase text-xs shadow-brutal-sm mb-4">
              <Flame className="w-3.5 h-3.5" /> Live Feed
            </span>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
              Tech &amp; Deals
            </h1>
            <p className="font-mono text-sm md:text-base text-brand-black/80 mt-2">
              Latest product launches, deals &amp; tech updates—click Verify to check prices.
            </p>
          </div>
          <Link
            href="/salary"
            className="w-fit bg-brand-black text-brand-white px-6 py-3 border-2 border-brand-black font-bold uppercase text-xs shadow-brutal hover:bg-brand-lime hover:text-brand-black transition-colors flex items-center gap-2"
          >
            Check Any Product <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        {deals.length === 0 ? (
          <div className="border-2 border-brand-black bg-brand-gray/30 p-16 text-center shadow-brutal">
            <p className="font-mono text-sm uppercase font-bold text-gray-500">
              No live deals fetched right now. Try searching directly on /demo.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deals.map((deal, idx) => (
              <div
                key={idx}
                className="bg-white border-2 border-brand-black shadow-brutal hover:-translate-y-1 transition-all flex flex-col justify-between overflow-hidden"
              >
                <DealImage src={deal.image} alt={deal.title} />

                <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-1.5">
                        <span className="px-2.5 py-0.5 bg-brand-gray border border-brand-black font-mono text-[10px] font-bold uppercase">
                          {deal.source}
                        </span>
                        <span className="px-2 py-0.5 bg-brand-sky/50 border border-brand-black font-mono text-[10px] font-bold uppercase">
                          Scraped
                        </span>
                      </div>
                      {deal.price && (
                        <span className="px-2.5 py-0.5 bg-brand-lime border border-brand-black font-mono text-xs font-bold">
                          {deal.price}
                        </span>
                      )}
                    </div>

                    <h2 className="font-black text-lg uppercase tracking-tight line-clamp-2">
                      {deal.title}
                    </h2>
                  </div>

                  <div className="pt-4 border-t-2 border-brand-black/10 flex items-center justify-between gap-3">
                    <a
                      href={deal.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-bold uppercase underline flex items-center gap-1 text-gray-600 hover:text-brand-black"
                    >
                      Read <ExternalLink className="w-3 h-3" />
                    </a>

                  <Link
                    href={`/demo?q=${encodeURIComponent(
                      (() => {
                        const shortTitle = deal.title.split(":")[0].split(/\s+/).slice(0, 5).join(" ");
                        return deal.price ? `${shortTitle} at ${deal.price}` : shortTitle;
                      })()
                    )}`}
                    className="px-4 py-2 bg-brand-black text-brand-white border-2 border-brand-black font-bold uppercase text-xs hover:bg-brand-lime hover:text-brand-black transition-colors shadow-brutal-sm"
                  >
                    Verify Price
                  </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
