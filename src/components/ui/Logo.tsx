import React from "react";

interface LogoProps {
  dark?: boolean;
  size?: number;
  className?: string;
}

export function LogoMark({ size = 32 }: { size?: number }) {
  const radius = Math.round(size * 0.31);
  const iconSize = Math.round(size * 0.62);
  return (
    <div
      className="flex items-center justify-center shrink-0"
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: "linear-gradient(145deg, #7C88FF, #3B49E6 60%, #222C9E)",
        boxShadow:
          "0 8px 18px -8px rgba(59, 73, 230, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.4)",
      }}
    >
      <svg width={iconSize} height={iconSize} viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 2.6l7.6 2.9v5.8c0 4.7-3.1 8.4-7.6 10.1-4.5-1.7-7.6-5.4-7.6-10.1V5.5z"
          fill="none"
          stroke="#ffffff"
          strokeWidth="1.7"
          strokeLinejoin="round"
          opacity="0.95"
        />
        <path
          d="M8.4 12.2l2.6 2.6 4.8-5.2"
          fill="none"
          stroke="#7DF0E1"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
}

export function Logo({ dark = false, size = 32, className = "" }: LogoProps) {
  return (
    <div
      className={`inline-flex items-center gap-[9px] font-extrabold text-[19px] tracking-[-0.035em] ${
        dark ? "text-white" : "text-ink"
      } ${className}`}
    >
      <LogoMark size={size} />
      <span>
        insuro<span className="text-aqua">.</span>
      </span>
    </div>
  );
}
