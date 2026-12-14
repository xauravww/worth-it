import Link from "next/link";
import React from "react";

interface AdminButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
}

const BUTTON_CLASS =
  "inline-flex items-center gap-2 px-4 py-2.5 bg-brand-black border-2 border-brand-black font-bold uppercase tracking-widest text-xs text-brand-white hover:bg-brand-lime hover:text-brand-black transition-all shadow-brutal cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed";

export default function AdminButton({
  children,
  href,
  onClick,
  type = "button",
  disabled,
}: AdminButtonProps) {
  if (href) {
    return (
      <Link href={href} className={BUTTON_CLASS}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={BUTTON_CLASS}
    >
      {children}
    </button>
  );
}
