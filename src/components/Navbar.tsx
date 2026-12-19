"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import LogoutButton from "@/components/admin/LogoutButton";

export default function Navbar({ isAuthenticated = false }: { isAuthenticated?: boolean }) {
  const pathname = usePathname();
  const isAdmin = isAuthenticated || (pathname?.startsWith("/admin") && pathname !== "/admin/login");
  const [mobileOpen, setMobileOpen] = useState(false);

  const publicItems = [
    { label: "Home", href: "/" },
    { label: "Jobs", href: "/jobs" },
    { label: "Docs", href: "/docs" },
  ];

  const adminItems = [
    { label: "Dashboard", href: "/admin/dashboard" },
    { label: "Salary History", href: "/admin/database" },
    { label: "Preferences", href: "/admin/preferences" },
    { label: "Reports", href: "/admin/reports" },
  ];

  const navItems = isAdmin ? adminItems : publicItems;

  return (
    <>
      {/* Top Marquee */}
      <div className="bg-brand-black text-brand-lime overflow-hidden py-2 whitespace-nowrap relative border-b-2 border-brand-black z-50">
        <div className="inline-block animate-marquee-left font-mono font-bold uppercase tracking-widest text-xs md:text-sm">
          <span className="mx-6">LIVE INDIA &amp; GLOBAL TECH SALARIES</span>
          <span className="mx-6">THOUSANDS OF DIRECT ATS ROLES</span>
          <span className="mx-6">CHECK IF YOUR CTC IS WORTH IT</span>
          <span className="mx-6">FREE BETA ACCESS</span>
          <span className="mx-6">LIVE INDIA &amp; GLOBAL TECH SALARIES</span>
          <span className="mx-6">THOUSANDS OF DIRECT ATS ROLES</span>
          <span className="mx-6">CHECK IF YOUR CTC IS WORTH IT</span>
          <span className="mx-6">FREE BETA ACCESS</span>
        </div>
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-40 bg-brand-white border-b-2 border-brand-black">
        <nav className="max-w-[1920px] mx-auto flex justify-between items-center h-16 pl-6 pr-2 md:pr-0">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-black rounded-full flex items-center justify-center text-brand-white">
              <Star className="w-4 h-4 fill-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase italic">
              WORTH-IT
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center h-full">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "h-full flex items-center px-6 border-l-2 border-brand-black font-bold text-sm uppercase transition-colors",
                    isActive
                      ? "bg-brand-lime text-brand-black"
                      : "hover:bg-brand-lime text-brand-black"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            {isAdmin ? (
              <div className="h-full flex items-center px-6 border-l-2 border-brand-black bg-brand-black text-brand-white">
                <LogoutButton className="!p-0 !border-0 !bg-transparent !text-brand-lime hover:!text-white font-bold text-sm uppercase" />
              </div>
            ) : (
              <Link
                href="/salary"
                className={cn(
                  "h-full flex items-center px-8 font-bold text-sm uppercase transition-colors border-l-2 border-brand-black",
                  pathname === "/salary"
                    ? "bg-brand-lime text-brand-black"
                    : "bg-brand-black text-brand-white hover:bg-brand-lime hover:text-brand-black"
                )}
              >
                Check CTC
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden p-4"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-brand-white border-b-2 border-brand-black absolute w-full left-0 top-16 shadow-brutal-lg z-40">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block p-4 border-t border-brand-gray font-bold uppercase hover:bg-brand-lime"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/salary"
              onClick={() => setMobileOpen(false)}
              className="block p-4 border-t-2 border-brand-black bg-brand-black text-brand-white font-bold uppercase text-center hover:bg-brand-lime hover:text-brand-black"
            >
              Start Check
            </Link>
          </div>
        )}
      </header>
    </>
  );
}
