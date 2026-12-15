"use client";

import React from "react";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  count?: number;
}

interface SegmentedProps<T extends string> {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (value: T) => void;
  dark?: boolean;
  className?: string;
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  dark = false,
  className = "",
}: SegmentedProps<T>) {
  return (
    <div
      role="tablist"
      className={`flex items-center gap-1 p-1 rounded-[16px] ${
        dark
          ? "bg-white/[0.08] border border-white/[0.1]"
          : "bg-[#E9ECF7] border border-[#DFE3F2]"
      } ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            role="tab"
            type="button"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={`flex-1 py-2 px-2.5 rounded-[12px] text-[12px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              active
                ? dark
                  ? "bg-indigo text-white shadow-sm"
                  : "bg-white text-ink shadow-[0_2px_8px_rgba(11,17,48,0.08)]"
                : dark
                  ? "text-white/65 hover:text-white"
                  : "text-ink-2 hover:text-ink"
            }`}
          >
            <span className="truncate">{opt.label}</span>
            {opt.count !== undefined ? (
              <span
                className={`num text-[10.5px] px-1.5 py-0.5 rounded-full ${
                  active
                    ? dark
                      ? "bg-white/20 text-white"
                      : "bg-[#EEF0FF] text-indigo-ink"
                    : dark
                      ? "bg-white/10 text-white/60"
                      : "bg-white/60 text-muted"
                }`}
              >
                {opt.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
