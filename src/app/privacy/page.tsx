import { ArrowLeft, Lock } from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicy() {
  return (
    <main className="bg-brand-white text-brand-black font-sans selection:bg-brand-lime selection:text-brand-black">
      {/* Hero */}
      <section className="border-b-2 border-brand-black bg-brand-sky/30 py-14 px-6">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block bg-brand-lime border-2 border-brand-black px-3 py-1 font-mono font-bold uppercase text-xs shadow-brutal-sm mb-4">
            Simple &amp; Clear
          </span>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">
            Your Privacy
          </h1>
          <p className="font-mono text-sm md:text-base text-brand-black/80 max-w-xl">
            We only benchmark salaries and open roles. We don&apos;t track who you are.
          </p>
        </div>
      </section>

      {/* 3 Simple Rules */}
      <section className="py-14 px-6 border-b-2 border-brand-black bg-brand-gray/30">
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 border-2 border-brand-black shadow-brutal">
            <div className="font-black uppercase text-lg mb-2">No Sign-Up Needed</div>
            <p className="font-mono text-sm text-gray-700">
              We never ask for your name, email, or phone number.
            </p>
          </div>

          <div className="bg-brand-lime/40 p-6 border-2 border-brand-black shadow-brutal">
            <div className="font-black uppercase text-lg mb-2">Only Salary Data</div>
            <p className="font-mono text-sm text-gray-800">
              We only save the role, experience, city, and CTC to improve benchmarks.
            </p>
          </div>

          <div className="bg-brand-sky/20 p-6 border-2 border-brand-black shadow-brutal">
            <div className="font-black uppercase text-lg mb-2">No Ad Tracking</div>
            <p className="font-mono text-sm text-gray-700">
              No cookies following you around the web. Ever.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Bar */}
      <section className="bg-brand-lime py-10 px-6 border-b-2 border-brand-black">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Lock className="w-5 h-5" />
            <span className="font-bold uppercase text-sm">
              Safe, fast, and private by default.
            </span>
          </div>
          <Link
            href="/"
            className="bg-brand-white text-brand-black px-5 py-2.5 border-2 border-brand-black font-bold uppercase text-xs shadow-brutal hover:bg-brand-black hover:text-brand-white transition-colors flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
