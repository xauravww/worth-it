"use client";

import React, { useState, useEffect, useRef } from "react";
import { Trash2, Loader2, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import AdminTable from "@/components/admin/AdminTable";
import { getReportedUrls, deleteReportedUrl } from "@/lib/actions";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function ReportsPage() {
  const [reports, setReports] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const [visibleCount, setVisibleCount] = useState(10);
  const sentinelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    loadReports();
  }, []);

  async function loadReports() {
    setLoading(true);
    try {
      const data = await getReportedUrls();
      setReports(data);
    } catch (error) {
      console.error("Failed to load reports:", error);
    } finally {
      setLoading(false);
    }
  }

  async function confirmDelete() {
    if (!deleteId) return;
    await deleteReportedUrl(deleteId);
    setReports((prev) => prev.filter((r) => r.id !== deleteId));
    setDeleteId(null);
  }

  const visibleReports = reports.slice(0, visibleCount);
  const hasMore = visibleCount < reports.length;

  useEffect(() => {
    if (!hasMore || !sentinelRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => prev + 10);
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [hasMore]);

  return (
    <div className="max-w-7xl mx-auto font-sans text-brand-black overflow-x-hidden px-4 md:px-0">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 border-b-2 border-brand-black pb-6">
        <div>
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">
            Reports
          </h1>
          <p className="font-mono text-xs uppercase font-bold text-gray-500">
            {reports.length} flagged URLs pending review
          </p>
        </div>
        <div className="bg-brand-lime border-2 border-brand-black px-5 py-2.5 font-mono font-bold text-sm uppercase tracking-widest shadow-brutal-sm">
          {reports.length} Pending
        </div>
      </div>

      <AdminTable
        headers={[
          { label: "Report" },
          { label: "URL" },
          { label: "Actions", align: "right" },
        ]}
        searchPlaceholder="SEARCH REPORTS..."
      >
        {loading ? (
          <tr>
            <td colSpan={3} className="px-6 py-20 text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-brand-black" />
            </td>
          </tr>
        ) : reports.length === 0 ? (
          <tr>
            <td colSpan={3} className="px-6 py-20 text-center">
              <p className="font-mono text-xs uppercase font-bold text-gray-500">
                No missing price reports found.
              </p>
            </td>
          </tr>
        ) : (
          visibleReports.map((report) => (
            <tr key={report.id} className="hover:bg-brand-lime/20 transition-colors">
              <td className="px-6 py-4 max-w-xs">
                <div className="font-bold text-sm uppercase tracking-tight truncate">
                  {report.title || "Untitled Source"}
                </div>
                <div className="font-mono text-[10px] text-gray-400">#{report.id}</div>
              </td>
              <td className="px-6 py-4 max-w-xs">
                <a
                  href={report.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs underline truncate block"
                >
                  {report.url}
                </a>
              </td>
              <td className="px-6 py-4 text-right">
                <button
                  type="button"
                  onClick={() => setDeleteId(report.id)}
                  className="p-2 border-2 border-brand-black text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-brutal-sm cursor-pointer"
                  title="Delete Report"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </td>
            </tr>
          ))
        )}
      </AdminTable>

      {hasMore && (
        <div ref={sentinelRef} className="py-6 text-center font-mono text-xs uppercase text-gray-500">
          Loading more...
        </div>
      )}

      <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="rounded-none border-2 border-brand-black shadow-brutal-lg bg-white">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 font-black uppercase">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              Delete Report
            </DialogTitle>
            <DialogDescription className="font-mono text-xs">
              Are you sure you want to remove this reported URL?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button
              variant="outline"
              onClick={() => setDeleteId(null)}
              className="rounded-none border-2 border-brand-black"
            >
              Cancel
            </Button>
            <Button
              onClick={confirmDelete}
              className="rounded-none border-2 border-brand-black bg-red-600 text-white hover:bg-red-700"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
