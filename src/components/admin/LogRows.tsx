"use client";

import { useState } from "react";
import { X } from "lucide-react";

interface LogItem {
  id: string;
  query: string;
  priceResult: number | null;
  responseTime: number | null;
  status: string;
  deepSearch: boolean;
  timestamp: string | Date;
}

export default function LogRows({ logs }: { logs: LogItem[] }) {
  const [selected, setSelected] = useState<LogItem | null>(null);

  return (
    <>
      {logs.map((log) => (
        <tr
          key={log.id}
          onClick={() => setSelected(log)}
          className="hover:bg-brand-lime/20 transition-colors group cursor-pointer"
        >
          <td className="px-6 py-4 font-mono text-xs">
            <div className="font-bold text-brand-black">
              {new Date(log.timestamp).toLocaleTimeString()}
            </div>
            <div className="text-gray-400">
              {new Date(log.timestamp).toLocaleDateString()}
            </div>
          </td>
          <td className="px-6 py-4 max-w-xs">
            <div className="text-sm font-bold text-brand-black uppercase tracking-tight truncate group-hover:underline decoration-2 underline-offset-4">
              {log.query}
            </div>
          </td>
          <td className="px-6 py-4">
            <div className="text-lg font-black text-brand-black">
              ₹{log.priceResult?.toLocaleString() || "0"}
            </div>
          </td>
          <td className="px-6 py-4 font-mono text-xs font-bold text-gray-600">
            {log.responseTime ?? 0}ms
          </td>
          <td className="px-6 py-4">
            <span
              className={`inline-block px-2.5 py-1 border-2 border-brand-black font-mono text-[10px] font-bold uppercase ${
                log.status === "success"
                  ? "bg-brand-lime text-brand-black"
                  : "bg-red-500 text-white"
              }`}
            >
              {log.status}
            </span>
          </td>
        </tr>
      ))}

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white border-2 border-brand-black shadow-brutal-lg max-w-lg w-full p-6 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b-2 border-brand-black pb-3">
              <h3 className="font-black text-xl uppercase tracking-tight">
                Log Details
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
                  Query
                </span>
                <p className="text-sm font-bold text-brand-black bg-brand-gray/50 p-3 border border-brand-black break-words">
                  {selected.query}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="border border-brand-black p-3">
                  <span className="text-gray-500 uppercase font-bold block">
                    Price Result
                  </span>
                  <span className="text-lg font-black">
                    ₹{selected.priceResult?.toLocaleString() || "0"}
                  </span>
                </div>
                <div className="border border-brand-black p-3">
                  <span className="text-gray-500 uppercase font-bold block">
                    Latency
                  </span>
                  <span className="text-lg font-black">
                    {selected.responseTime ?? 0}ms
                  </span>
                </div>
              </div>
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
