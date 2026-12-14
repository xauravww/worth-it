import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-[calc(100vh-8rem)] bg-brand-sky/20 text-brand-black font-sans selection:bg-brand-lime selection:text-brand-black flex items-center justify-center p-6 relative overflow-hidden">
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[28vw] font-black italic text-white/50 select-none pointer-events-none -rotate-12">
        404
      </span>

      <div className="max-w-lg w-full bg-white border-2 border-brand-black p-8 md:p-10 shadow-brutal-lg relative z-10 space-y-6">
        <span className="inline-block bg-brand-lime border-2 border-brand-black px-3 py-1 font-mono font-bold uppercase text-xs shadow-brutal-sm">
          Error 404
        </span>

        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter leading-none">
          Page Not Found
        </h1>

        <p className="font-mono text-sm text-gray-600 leading-relaxed">
          This page doesn&apos;t exist or may have moved. Head back home to check a price.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-black text-brand-white border-2 border-brand-black font-bold uppercase tracking-widest text-xs hover:bg-brand-lime hover:text-brand-black transition-all shadow-brutal"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </Link>
      </div>
    </main>
  );
}
