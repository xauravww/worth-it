export const dynamic = "force-dynamic";

import { getEntries, deleteEntry } from "@/lib/actions";
import prisma from "@/lib/db";
import { Plus, Database } from "lucide-react";
import Link from "next/link";
import Pagination from "@/components/admin/Pagination";
import AdminTable from "@/components/admin/AdminTable";
import DatabaseRows from "@/components/admin/DatabaseRows";

export default async function DatabasePage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const params = await searchParams;
  const currentPage = Number(params.page) || 1;
  const { entries, totalPages, totalCount } = await getEntries(currentPage, 10);
  const recentLogs = await prisma.log.findMany({
    orderBy: { timestamp: "desc" },
    take: 50,
  });

  const entriesWithJourney = entries.map((entry: any) => {
    const matchedLog = recentLogs.find(
      (l) =>
        l.query.toLowerCase().includes(entry.item.toLowerCase()) ||
        entry.item.toLowerCase().includes(l.query.toLowerCase())
    );
    return {
      ...entry,
      journey: (matchedLog?.journey as any[]) || null,
      responseTime: matchedLog?.responseTime ?? null,
    };
  });

  async function handleDelete(id: string) {
    "use server";
    await deleteEntry(id);
  }

  return (
    <div className="max-w-7xl mx-auto overflow-x-hidden px-4 md:px-0">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b-2 border-brand-black pb-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">
            Price History
          </h1>
          <p className="font-mono text-xs uppercase font-bold text-gray-500">
            {totalCount} saved price entries
          </p>
        </div>
        <Link
          href="/demo"
          className="flex items-center gap-2 px-4 py-2.5 bg-brand-black border-2 border-brand-black font-bold uppercase tracking-widest text-xs text-brand-white hover:bg-brand-lime hover:text-brand-black transition-all shadow-brutal"
        >
          <Plus className="w-4 h-4" /> Add Entry
        </Link>
      </div>

      <AdminTable
        headers={[
          { label: "Item Details" },
          { label: "Location" },
          { label: "Price" },
          { label: "Date Added" },
          { label: "Actions", align: "right" },
        ]}
        searchPlaceholder="SEARCH ENTRIES..."
      >
        <DatabaseRows entries={entriesWithJourney} onDelete={handleDelete} />
        {entries.length === 0 && (
          <tr>
            <td colSpan={5} className="px-8 py-24 text-center">
              <div className="flex flex-col items-center gap-4">
                <Database className="w-10 h-10 text-gray-400" />
                <p className="text-gray-500 font-mono text-xs font-bold uppercase tracking-widest">
                  No saved price entries yet.
                </p>
              </div>
            </td>
          </tr>
        )}
      </AdminTable>

      <div className="mt-8">
        <Pagination totalPages={totalPages} currentPage={currentPage} />
      </div>
    </div>
  );
}
