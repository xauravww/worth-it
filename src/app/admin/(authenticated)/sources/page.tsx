"use client";

import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { Plus, Trash2, Loader2, Zap, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import AdminTable from "@/components/admin/AdminTable";
import {
  getTrustedSources,
  addTrustedSource,
  deleteTrustedSource,
  toggleSourceStatus,
  getBlacklistRules,
  addBlacklistRule,
  deleteBlacklistRule,
  updateTrustedSource,
} from "@/lib/actions";

export default function SourcesPage() {
  const [sources, setSources] = useState<any[]>([]);
  const [blacklistRules, setBlacklistRules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const [sourceDialogOpen, setSourceDialogOpen] = useState(false);
  const [editingSourceId, setEditingSourceId] = useState<number | null>(null);
  const [name, setName] = useState("");
  const [url, setUrl] = useState("");
  const [category, setCategory] = useState("E-Commerce");
  const [priceSelector, setPriceSelector] = useState("");

  const [ruleDialogOpen, setRuleDialogOpen] = useState(false);
  const [pattern, setPattern] = useState("");
  const [reason, setReason] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    try {
      const [s, r] = await Promise.all([getTrustedSources(), getBlacklistRules()]);
      setSources(s);
      setBlacklistRules(r);
    } catch {
      toast.error("Failed to load sources");
    } finally {
      setLoading(false);
    }
  }

  function openAddDialog() {
    setEditingSourceId(null);
    setName("");
    setUrl("");
    setCategory("E-Commerce");
    setPriceSelector("");
    setSourceDialogOpen(true);
  }

  function openEditDialog(source: any) {
    setEditingSourceId(source.id);
    setName(source.name);
    setUrl(source.url);
    setCategory(source.category);
    setPriceSelector(source.priceSelector || "");
    setSourceDialogOpen(true);
  }

  async function handleSaveSource(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingSourceId) {
        await updateTrustedSource(editingSourceId, name, url, category, priceSelector);
        toast.success("Source updated");
      } else {
        await addTrustedSource(name, url, category, priceSelector);
        toast.success("Source added");
      }
      setSourceDialogOpen(false);
      await loadData();
    } catch {
      toast.error("Failed to save source");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggleStatus(id: number, current: boolean) {
    await toggleSourceStatus(id, !current);
    setSources((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isActive: !current } : s))
    );
  }

  async function handleDeleteSource(id: number) {
    await deleteTrustedSource(id);
    setSources((prev) => prev.filter((s) => s.id !== id));
    toast.success("Source deleted");
  }

  async function handleAddRule(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    try {
      await addBlacklistRule(pattern, reason);
      toast.success("Rule added");
      setRuleDialogOpen(false);
      setPattern("");
      setReason("");
      await loadData();
    } catch {
      toast.error("Failed to add rule");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDeleteRule(id: number) {
    await deleteBlacklistRule(id);
    setBlacklistRules((prev) => prev.filter((r) => r.id !== id));
    toast.success("Rule deleted");
  }

  return (
    <div className="max-w-7xl mx-auto space-y-8 overflow-x-hidden px-4 md:px-0">
      <div className="border-b-2 border-brand-black pb-6">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none mb-2">
          Sources
        </h1>
        <p className="font-mono text-xs uppercase font-bold text-gray-500">
          Manage verified domains &amp; blacklist rules
        </p>
      </div>

      <Tabs defaultValue="sources" className="w-full">
        <TabsList className="mb-8 w-full justify-start rounded-none bg-transparent p-0 h-auto gap-3">
          <TabsTrigger
            value="sources"
            className="rounded-none border-2 border-brand-black px-5 py-2.5 font-bold uppercase tracking-widest text-xs bg-white text-brand-black data-[state=active]:bg-brand-lime data-[state=active]:text-brand-black shadow-brutal-sm transition-all cursor-pointer"
          >
            Verified Sources
          </TabsTrigger>
          <TabsTrigger
            value="blacklist"
            className="rounded-none border-2 border-brand-black px-5 py-2.5 font-bold uppercase tracking-widest text-xs bg-white text-brand-black data-[state=active]:bg-brand-black data-[state=active]:text-brand-lime shadow-brutal-sm transition-all cursor-pointer"
          >
            Blacklist Rules
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sources" className="space-y-6">
          <div className="flex justify-end">
            <Button
              onClick={openAddDialog}
              className="h-11 px-5 text-xs font-bold uppercase tracking-widest rounded-none border-2 border-brand-black bg-brand-black text-brand-white hover:bg-brand-lime hover:text-brand-black shadow-brutal transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Source
            </Button>
          </div>

          <AdminTable
            headers={[
              { label: "Source" },
              { label: "Category" },
              { label: "Status" },
              { label: "Actions", align: "right" },
            ]}
            searchPlaceholder="SEARCH SOURCES..."
          >
            {loading ? (
              <tr>
                <td colSpan={4} className="px-6 py-20 text-center">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto text-brand-black" />
                </td>
              </tr>
            ) : sources.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-6 py-20 text-center">
                  <AlertCircle className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                  <p className="font-mono text-xs uppercase font-bold text-gray-500">
                    No sources yet.
                  </p>
                </td>
              </tr>
            ) : (
              sources.map((source) => (
                <tr key={source.id} className="hover:bg-brand-lime/20 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-sm uppercase tracking-tight">{source.name}</div>
                    <div className="font-mono text-xs text-gray-500 truncate max-w-xs">{source.url}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-2.5 py-1 border-2 border-brand-black bg-brand-lime font-mono text-[10px] font-bold uppercase">
                      {source.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(source.id, source.isActive)}
                      className={`px-2.5 py-1 border-2 border-brand-black font-mono text-[10px] font-bold uppercase cursor-pointer ${
                        source.isActive ? "bg-brand-black text-brand-lime" : "bg-white text-gray-500"
                      }`}
                    >
                      {source.isActive ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => openEditDialog(source)}
                        className="p-2 border-2 border-brand-black text-brand-black hover:bg-brand-lime transition-all shadow-brutal-sm cursor-pointer"
                        title="Edit Source"
                      >
                        <Zap className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteSource(source.id)}
                        className="p-2 border-2 border-brand-black text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-brutal-sm cursor-pointer"
                        title="Delete Source"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </AdminTable>
        </TabsContent>

        <TabsContent value="blacklist" className="space-y-6">
          <div className="flex justify-end">
            <Button
              onClick={() => setRuleDialogOpen(true)}
              className="h-11 px-5 text-xs font-bold uppercase tracking-widest rounded-none border-2 border-brand-black bg-brand-black text-brand-white hover:bg-brand-lime hover:text-brand-black shadow-brutal transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 mr-2" /> Add Rule
            </Button>
          </div>

          <AdminTable
            headers={[
              { label: "Pattern" },
              { label: "Reason" },
              { label: "Actions", align: "right" },
            ]}
            searchPlaceholder="SEARCH RULES..."
          >
            {loading ? (
              <tr>
                <td colSpan={3} className="px-6 py-20 text-center">
                  <Loader2 className="w-8 h-8 animate-spin mx-auto text-brand-black" />
                </td>
              </tr>
            ) : blacklistRules.length === 0 ? (
              <tr>
                <td colSpan={3} className="px-6 py-20 text-center">
                  <p className="font-mono text-xs uppercase font-bold text-gray-500">
                    No rules yet.
                  </p>
                </td>
              </tr>
            ) : (
              blacklistRules.map((rule) => (
                <tr key={rule.id} className="hover:bg-brand-lime/20 transition-colors">
                  <td className="px-6 py-4 font-mono font-bold text-sm">{rule.pattern}</td>
                  <td className="px-6 py-4 font-mono text-xs text-gray-500">{rule.reason || "Blocked"}</td>
                  <td className="px-6 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDeleteRule(rule.id)}
                      className="p-2 border-2 border-brand-black text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-brutal-sm cursor-pointer"
                      title="Delete Rule"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </AdminTable>
        </TabsContent>
      </Tabs>

      <Dialog open={sourceDialogOpen} onOpenChange={setSourceDialogOpen}>
        <DialogContent className="rounded-none border-2 border-brand-black shadow-brutal-lg bg-white">
          <DialogHeader>
            <DialogTitle className="font-black uppercase">
              {editingSourceId ? "Edit Source" : "Add Source"}
            </DialogTitle>
            <DialogDescription className="font-mono text-xs">
              Configure a verified store domain.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSaveSource} className="space-y-4">
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name (e.g. Amazon)" required className="rounded-none border-2 border-brand-black font-mono text-sm" />
            <Input value={url} onChange={(e) => setUrl(e.target.value)} placeholder="URL (e.g. https://amazon.in)" required className="rounded-none border-2 border-brand-black font-mono text-sm" />
            <Input value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Category" required className="rounded-none border-2 border-brand-black font-mono text-sm" />
            <Input value={priceSelector} onChange={(e) => setPriceSelector(e.target.value)} placeholder="CSS Selector (optional)" className="rounded-none border-2 border-brand-black font-mono text-sm" />
            <DialogFooter>
              <Button type="submit" disabled={submitting} className="rounded-none border-2 border-brand-black bg-brand-black text-brand-white hover:bg-brand-lime hover:text-brand-black font-bold uppercase text-xs">
                {submitting ? "Saving..." : "Save"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={ruleDialogOpen} onOpenChange={setRuleDialogOpen}>
        <DialogContent className="rounded-none border-2 border-brand-black shadow-brutal-lg bg-white">
          <DialogHeader>
            <DialogTitle className="font-black uppercase">Add Blacklist Rule</DialogTitle>
            <DialogDescription className="font-mono text-xs">
              Block a domain or pattern from search results.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddRule} className="space-y-4">
            <Input value={pattern} onChange={(e) => setPattern(e.target.value)} placeholder="Domain or pattern" required className="rounded-none border-2 border-brand-black font-mono text-sm" />
            <Input value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason (optional)" className="rounded-none border-2 border-brand-black font-mono text-sm" />
            <DialogFooter>
              <Button type="submit" disabled={submitting} className="rounded-none border-2 border-brand-black bg-brand-black text-brand-white hover:bg-brand-lime hover:text-brand-black font-bold uppercase text-xs">
                {submitting ? "Saving..." : "Add Rule"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
