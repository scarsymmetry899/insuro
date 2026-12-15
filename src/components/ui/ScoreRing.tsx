"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";

interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
  dark?: boolean;
  label?: string;
  sublabel?: string;
  className?: string;
}

export function ScoreRing({
  score,
  size = 64,
  strokeWidth = 6,
  dark = false,
  label,
  sublabel,
  className = "",
}: ScoreRingProps) {
  const id = useId().replace(/:/g, "");
  const clamped = Math.max(0, Math.min(100, Math.round(score)));
  const pct = clamped / 100;
  const r = (size - strokeWidth) / 2;
  const c = 2 * Math.PI * r;

  const isLow = clamped < 60;
  const isMid = clamped >= 60 && clamped < 75;

  const c1 = isLow ? "#FF9A9A" : isMid ? "#FFCB73" : "#7DF0E1";
  const c2 = isLow ? "#E5484D" : isMid ? "#F5A524" : "#4B5BFF";
  const track = dark ? "rgba(255,255,255,0.12)" : "rgba(11,17,48,0.08)";

  return (
    <div
      className={`relative inline-flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-label={`Insuro score ${clamped} out of 100`}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ transform: "rotate(-90deg)" }}
      >
        <defs>
          <linearGradient id={`ring-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={c1} />
            <stop offset="100%" stopColor={c2} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={track}
          strokeWidth={strokeWidth}
          fill="none"
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke={`url(#ring-${id})`}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={`${c} ${c}`}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct) }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span
          className={`num font-extrabold ${
            size >= 96 ? "text-[28px]" : size >= 64 ? "text-[19px]" : "text-[14px]"
          } ${dark ? "text-white" : "text-ink"}`}
        >
          {label ?? clamped}
        </span>
        {sublabel ? (
          <span
            className={`text-[10px] font-bold mt-0.5 ${
              dark ? "text-white/60" : "text-muted"
            }`}
          >
            {sublabel}
          </span>
        ) : null}
      </div>
    </div>
  );
}
