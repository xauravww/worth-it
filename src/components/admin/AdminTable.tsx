"use client";

import React, { useState } from "react";
import { Filter, Search } from "lucide-react";

interface AdminTableProps {
  headers: { label: string; align?: "left" | "right" }[];
  children: React.ReactNode;
  searchPlaceholder?: string;
  filterOptions?: { label: string; value: string }[];
}

export default function AdminTable({
  headers,
  children,
  searchPlaceholder = "SEARCH...",
  filterOptions = [
    { label: "ALL", value: "all" },
    { label: "TODAY", value: "today" },
    { label: "THIS WEEK", value: "week" },
  ],
}: AdminTableProps) {
  const [showSearch, setShowSearch] = useState(false);
  const [selectedFilter, setSelectedFilter] = useState(filterOptions[0]?.value || "all");

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setShowSearch((prev) => !prev)}
          className={`flex items-center gap-2 px-4 py-2 border-2 border-brand-black font-bold uppercase tracking-widest text-xs transition-all shadow-brutal-sm cursor-pointer ${
            showSearch
              ? "bg-brand-lime text-brand-black"
              : "bg-white text-brand-black hover:bg-brand-lime"
          }`}
        >
          <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      <div className="bg-white border-2 border-brand-black shadow-brutal-lg">
        {showSearch && (
          <div className="p-4 border-b-2 border-brand-black bg-brand-gray/40 flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-black" />
              <input
                type="text"
                placeholder={searchPlaceholder}
                className="w-full pl-11 pr-4 py-2.5 bg-white border-2 border-brand-black text-sm font-mono font-bold uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-brand-lime placeholder:text-gray-400 transition-all"
              />
            </div>
            <select
              value={selectedFilter}
              onChange={(e) => setSelectedFilter(e.target.value)}
              className="px-4 py-2.5 bg-white border-2 border-brand-black text-xs font-mono font-bold uppercase tracking-widest focus:outline-none focus:ring-4 focus:ring-brand-lime cursor-pointer"
            >
              {filterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-brand-black text-brand-lime border-b-2 border-brand-black">
                {headers.map((h) => (
                  <th
                    key={h.label}
                    className={`px-6 py-4 text-xs font-mono font-bold uppercase tracking-widest ${
                      h.align === "right" ? "text-right" : "text-left"
                    }`}
                  >
                    {h.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-brand-black/10">
              {children}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
