import type { Metadata } from "next";
import { Public_Sans, Space_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { Toaster } from "react-hot-toast";
import { ArrowRight, Star } from "lucide-react";

const publicSans = Public_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "700", "800", "900"],
});

const spaceMono = Space_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "WORTH-IT | Real-Time Price Intelligence",
  description: "AI-powered price tracking, market memory, and real-time valuation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Doto:wght@100..900&display=swap" rel="stylesheet" />
      </head>
      <body
        className={`${publicSans.variable} ${spaceMono.variable} font-sans text-brand-black bg-brand-white overflow-x-hidden antialiased min-h-screen flex flex-col`}
      >
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0a0a0a",
              color: "#ffffff",
              border: "2px solid #0a0a0a",
              borderRadius: "0px",
              fontFamily: "monospace",
              fontWeight: "bold",
              textTransform: "uppercase",
              boxShadow: "4px 4px 0px 0px #D2F800",
            },
            success: {
              iconTheme: {
                primary: "#D2F800",
                secondary: "#0a0a0a",
              },
            },
            error: {
              iconTheme: {
                primary: "#EF4444",
                secondary: "#fff",
              },
            },
          }}
        />
        <footer className="bg-brand-black text-brand-lime py-12 border-t-2 border-white">
          <div className="max-w-[1920px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-brand-lime rounded-full flex items-center justify-center text-brand-black">
                  <Star className="w-4 h-4 fill-black" />
                </div>
                <span className="text-2xl font-black tracking-tighter uppercase italic text-white">
                  WORTH-IT
                </span>
              </div>
              <p className="text-sm text-gray-400 font-mono">
                © 2026 WorthIt Inc.
                <br />
                Brutal price accuracy.
              </p>
            </div>

            <div>
              <h4 className="font-bold uppercase text-white mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-gray-400 font-mono">
                <li>
                  <Link href="/demo" className="hover:text-brand-lime transition-colors">
                    Live Price Check
                  </Link>
                </li>
                <li>
                  <Link href="/admin/dashboard" className="hover:text-brand-lime transition-colors">
                    Admin Console
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase text-white mb-4">Legal &amp; Trust</h4>
              <ul className="space-y-2 text-sm text-gray-400 font-mono">
                <li>
                  <Link href="/privacy" className="hover:text-brand-lime transition-colors">
                    Privacy &amp; Data
                  </Link>
                </li>
                <li>
                  <Link href="/docs" className="hover:text-brand-lime transition-colors">
                    API Documentation
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold uppercase text-white mb-4">Price Alerts</h4>
              <div className="relative group">
                <div className="flex opacity-60 cursor-not-allowed">
                  <input
                    type="email"
                    disabled
                    placeholder="ENTER EMAIL"
                    className="bg-transparent border border-brand-lime p-2 text-white w-full font-mono text-sm focus:outline-none placeholder:text-gray-600 cursor-not-allowed"
                  />
                  <button
                    type="button"
                    disabled
                    className="bg-brand-lime text-brand-black px-4 font-bold flex items-center justify-center cursor-not-allowed"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute -top-9 left-0 bg-brand-lime text-brand-black border-2 border-brand-black px-2.5 py-1 font-mono text-[10px] font-bold uppercase whitespace-nowrap shadow-brutal-sm">
                  Newsletter disabled temporarily
                </span>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
