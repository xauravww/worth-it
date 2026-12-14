"use client";

import { Search, X } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface AIInputProps {
  id?: string;
  placeholder?: string;
  minHeight?: number;
  maxHeight?: number;
  onSubmit?: (value: string) => void;
  className?: string;
  initialValue?: string;
}

export function AIInput({
  id = "ai-input",
  placeholder = "Type a product name or URL...",
  minHeight = 56,
  onSubmit,
  className,
  initialValue = "",
}: AIInputProps) {
  const [inputValue, setInputValue] = useState(initialValue);

  useEffect(() => {
    if (initialValue) {
      setInputValue(initialValue);
    }
  }, [initialValue]);

  const handleReset = () => {
    if (!inputValue.trim()) return;
    onSubmit?.(inputValue);
  };

  const handleClear = () => {
    setInputValue("");
  };

  return (
    <div className={cn("relative max-w-2xl w-full mx-auto", className)}>
      <div
        className={cn(
          "relative flex items-stretch w-full bg-white border-2 border-brand-black shadow-brutal transition-all",
          "focus-within:ring-4 focus-within:ring-brand-lime"
        )}
        style={{ minHeight: `${minHeight}px` }}
      >
        <input
          id={id}
          type="text"
          placeholder={placeholder}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleReset();
            }
          }}
          className="flex-1 bg-transparent px-4 py-3 text-brand-black placeholder:text-gray-400 font-mono text-sm md:text-base focus:outline-none"
        />

        {inputValue && (
          <button
            onClick={handleClear}
            type="button"
            className="px-3 bg-brand-gray hover:bg-brand-lime border-l-2 border-brand-black transition-colors text-brand-black flex items-center justify-center cursor-pointer"
            title="Clear input"
          >
            <X className="w-4 h-4" />
          </button>
        )}

        <button
          onClick={handleReset}
          type="button"
          className="bg-brand-black text-brand-white px-6 font-bold uppercase tracking-widest text-xs md:text-sm hover:bg-brand-lime hover:text-brand-black transition-colors border-l-2 border-brand-black flex items-center gap-2 cursor-pointer"
        >
          <span>Check</span>
          <Search className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
