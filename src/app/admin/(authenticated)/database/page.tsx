export const dynamic = "force-dynamic";

import prisma from "@/lib/db";
import { Plus, Database } from "lucide-react";
import AdminTable from "@/components/admin/AdminTable";
import AdminButton from "@/components/admin/AdminButton";

export default async function SalaryHistoryPage() {
  const [entries, totalCount] = await Promise.all([
    prisma.salaryEntry.findMany({
      orderBy: { timestamp: "desc" },
      take: 100,
    }),
    prisma.salaryEntry.count(),
  ]);

  return (
    <div className="max-w-7xl mx-auto overflow-x-hidden px-4 md:px-0">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b-2 border-brand-black pb-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">
            Salary History
          </h1>
          <p className="font-mono text-xs uppercase font-bold text-gray-500">
            {totalCount} saved CTC entries
          </p>
        </div>
        <AdminButton href="/salary">
          <Plus className="w-4 h-4" /> Check CTC
        </AdminButton>
      </div>

      <AdminTable
        headers={[
          { label: "Role" },
          { label: "Location" },
          { label: "Exp" },
          { label: "CTC" },
          { label: "Date Added" },
        ]}
        searchPlaceholder="SEARCH SALARIES..."
      >
        {entries.map((entry) => (
          <tr key={entry.id} className="hover:bg-brand-lime/20 transition-colors">
            <td className="px-6 py-4 max-w-xs font-bold text-sm uppercase tracking-tight truncate">
              {entry.role}
            </td>
            <td className="px-6 py-4 max-w-[160px] font-mono text-xs font-bold text-gray-600 uppercase truncate">
              {entry.location}
            </td>
            <td className="px-6 py-4 font-mono text-xs font-bold">
              {entry.experienceYrs} yrs
            </td>
            <td className="px-6 py-4 text-lg font-black">
              ₹{entry.ctcLpa} LPA
            </td>
            <td className="px-6 py-4 font-mono text-xs font-bold text-gray-500 uppercase">
              {new Date(entry.timestamp).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}
            </td>
          </tr>
        ))}
        {entries.length === 0 && (
          <tr>
            <td colSpan={5} className="px-8 py-24 text-center">
              <div className="flex flex-col items-center gap-4">
                <Database className="w-10 h-10 text-gray-400" />
                <p className="text-gray-500 font-mono text-xs font-bold uppercase tracking-widest">
                  No salary entries yet.
                </p>
              </div>
            </td>
          </tr>
        )}
      </AdminTable>
    </div>
  );
}
