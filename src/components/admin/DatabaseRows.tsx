"use client";

import { useState, useEffect, useRef } from "react";
import { ExternalLink, Trash2, X } from "lucide-react";

interface JourneyStep {
  step: string;
  durationMs: number;
  detail?: string;
}

interface DatabaseEntry {
  id: string;
  item: string;
  location: string;
  price: number;
  timestamp: string | Date;
  isTrusted?: boolean;
  journey?: JourneyStep[] | null;
  responseTime?: number | null;
}

export default function DatabaseRows({
  entries,
  onDelete,
}: {
  entries: DatabaseEntry[];
  onDelete: (id: string) => Promise<void>;
}) {
  const [selected, setSelected] = useState<DatabaseEntry | null>(null);
  const [visibleCount, setVisibleCount] = useState(10);
  const sentinelRef = useRef<HTMLTableRowElement>(null);

  const visibleEntries = entries.slice(0, visibleCount);
  const hasMore = visibleCount < entries.length;

  useEffect(() => {
    if (!hasMore || !sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (obs) => {
        if (obs[0].isIntersecting) {
          setVisibleCount((prev) => prev + 10);
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore]);

  return (
    <>
      {visibleEntries.map((entry) => (
        <tr key={entry.id} className="hover:bg-brand-lime/20 transition-colors group">
          <td className="px-6 py-4 max-w-xs">
            <div className="font-bold text-brand-black uppercase tracking-tight text-sm truncate group-hover:underline decoration-2 underline-offset-4">
              {entry.item}
            </div>
            <div className="text-[10px] text-gray-400 font-mono mt-1 uppercase tracking-widest bg-gray-100 inline-block px-1 border border-gray-200">
              {entry.id}
            </div>
          </td>
          <td className="px-6 py-4 max-w-[160px]">
            <div className="text-xs font-mono font-bold text-gray-600 uppercase tracking-wide truncate">
              {entry.location}
            </div>
          </td>
          <td className="px-6 py-4">
            <div className="text-lg font-black text-brand-black">
              ₹{entry.price.toLocaleString()}
            </div>
          </td>
          <td className="px-6 py-4">
            <div className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider">
              {new Date(entry.timestamp).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </div>
          </td>
          <td className="px-6 py-4 text-right">
            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelected(entry)}
                className="p-2 border-2 border-brand-black text-brand-black hover:bg-brand-lime transition-all shadow-brutal-sm cursor-pointer"
                title="View Saved Entry"
              >
                <ExternalLink className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onDelete(entry.id)}
                className="p-2 border-2 border-brand-black text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-brutal-sm cursor-pointer"
                title="Delete Entry"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </td>
        </tr>
      ))}

      {hasMore && (
        <tr ref={sentinelRef}>
          <td colSpan={5} className="px-6 py-4 text-center font-mono text-xs uppercase text-gray-500">
            Loading more...
          </td>
        </tr>
      )}

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white border-2 border-brand-black shadow-brutal-lg max-w-lg w-full p-6 space-y-5 text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-brand-black pb-3">
              <h3 className="font-black text-xl uppercase tracking-tight">
                Saved Price Entry
              </h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 border-2 border-brand-black hover:bg-brand-lime transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 font-mono text-xs">
              <div>
                <span className="text-gray-500 uppercase font-bold block mb-1">
                  Item
                </span>
                <p className="text-sm font-bold text-brand-black bg-brand-gray/50 p-3 border border-brand-black uppercase">
                  {selected.item}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-brand-black p-3 bg-brand-lime/30">
                  <span className="text-gray-600 uppercase font-bold block">
                    Recorded Price
                  </span>
                  <span className="text-xl font-black">
                    ₹{selected.price.toLocaleString()}
                  </span>
                </div>
                <div className="border border-brand-black p-3">
                  <span className="text-gray-500 uppercase font-bold block">
                    Location
                  </span>
                  <span className="text-sm font-bold uppercase">
                    {selected.location}
                  </span>
                </div>
              </div>
              {selected.journey && selected.journey.length > 0 && (
                <div>
                  <span className="text-gray-500 uppercase font-bold block mb-2">
                    Query Journey ({selected.responseTime ?? 0}ms total)
                  </span>
                  <div className="space-y-1.5">
                    {selected.journey.map((j, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between border border-brand-black px-3 py-2 bg-brand-sky/15"
                      >
                        <span className="font-bold uppercase">{j.step}</span>
                        <span className="text-gray-600">
                          {j.detail ? `${j.detail} · ` : ""}
                          <strong>{j.durationMs}ms</strong>
                        </span>
                      </div>
                    ))}

      {hasMore && (
        <tr ref={sentinelRef}>
          <td colSpan={5} className="px-6 py-4 text-center font-mono text-xs uppercase text-gray-500">
            Loading more...
          </td>
        </tr>
      )}
                  </div>
                </div>
              )}
              <div className="flex justify-between text-gray-500 pt-2">
                <span>ID: {selected.id}</span>
                <span>{new Date(selected.timestamp).toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
