"use client";

import { useState } from "react";

export default function DealImage({
  src,
  alt,
}: {
  src: string | null;
  alt: string;
}) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="h-44 w-full border-b-2 border-brand-black bg-brand-lime/30 flex flex-col items-center justify-center relative overflow-hidden">
        <svg
          viewBox="0 0 120 80"
          className="w-28 h-20 text-brand-black"
          fill="none"
        >
          <rect
            x="10"
            y="14"
            width="100"
            height="52"
            fill="#D2F800"
            stroke="#0a0a0a"
            strokeWidth="3"
          />
          <circle cx="28" cy="40" r="6" fill="#0a0a0a" />
          <path
            d="M44 33h50M44 47h34"
            stroke="#0a0a0a"
            strokeWidth="4"
            strokeLinecap="square"
          />
        </svg>
        <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-brand-black/70">
          Worth-It Deal
        </span>
      </div>
    );
  }

  return (
    <div className="h-44 w-full border-b-2 border-brand-black bg-brand-gray/30 overflow-hidden">
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
