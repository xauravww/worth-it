
"use client";

import { useState } from "react";
import { adminLogin } from "@/lib/actions";
import { useRouter } from "next/navigation";
import { Zap, Lock, ArrowRight, AlertCircle, Loader2 } from "lucide-react";

export default function AdminLogin() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const formData = new FormData(e.currentTarget);
    const result = await adminLogin(formData);

    if (result.success) {
      router.push("/admin");
      router.refresh();
    } else {
      setError(result.error || "Login failed");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[calc(100vh-8rem)] bg-brand-sky/20 text-brand-black font-sans selection:bg-brand-lime selection:text-brand-black flex items-center justify-center p-4 overflow-hidden relative">
      <div className="max-w-md w-full relative z-10">
        <div className="bg-white border-2 border-brand-black p-8 shadow-brutal-lg">

          <div className="flex items-center gap-3 mb-8 pb-6 border-b-2 border-brand-black">
            <div className="w-10 h-10 bg-brand-lime border-2 border-brand-black flex items-center justify-center text-brand-black shrink-0 shadow-brutal-sm">
              <Zap className="w-5 h-5 fill-black" />
            </div>
            <div>
              <h1 className="font-black text-2xl uppercase tracking-tighter leading-none italic">Worth-It</h1>
              <p className="text-xs font-mono font-bold uppercase tracking-widest text-gray-500 mt-1">Admin Login</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider">Username</label>
              <input
                name="username"
                type="text"
                required
                placeholder="ADMIN"
                className="w-full px-4 py-3 bg-white border-2 border-brand-black text-brand-black font-mono text-sm focus:outline-none focus:ring-4 focus:ring-brand-lime placeholder:text-gray-400"
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider">Password</label>
              <input
                name="password"
                type="password"
                required
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-white border-2 border-brand-black text-brand-black font-mono text-sm focus:outline-none focus:ring-4 focus:ring-brand-lime placeholder:text-gray-400"
              />
            </div>

            {error && (
              <div className="bg-red-50 border-2 border-red-500 p-4 flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                <p className="text-sm font-bold text-red-700">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-brand-black text-brand-white py-4 font-bold uppercase tracking-widest hover:bg-brand-lime hover:text-brand-black transition-all border-2 border-brand-black shadow-brutal hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-brutal-sm active:translate-x-[4px] active:translate-y-[4px] active:shadow-none flex items-center justify-center gap-2 group disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <span>Authenticate</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t-2 border-black/10 text-center">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400">
              <Lock className="w-3 h-3" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
