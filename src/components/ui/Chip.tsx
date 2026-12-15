import React from "react";
import { Check, Flag, FileText } from "lucide-react";

export type ChipVariant = "ben" | "red" | "fine" | "amb" | "soft" | "ok" | "warn";

interface ChipProps {
  variant?: ChipVariant;
  dark?: boolean;
  sm?: boolean;
  icon?: boolean | React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

const LIGHT_STYLES: Record<ChipVariant, string> = {
  ben: "bg-[#E2F7EF] text-[#0B7A55] border border-[#C6EEDD]",
  red: "bg-[#FFECEE] text-[#C2323A] border border-[#FFD3D6]",
  fine: "bg-[#F1F2F7] text-[#5B6386] border border-[#E1E4EF]",
  amb: "bg-[#FFF3DC] text-[#9A6208] border border-[#F8E1B0]",
  soft: "bg-[#EEF0FF] text-[#3340C9]",
  ok: "bg-[#E2F7EF] text-[#0B7A55]",
  warn: "bg-[#FFF3DC] text-[#9A6208]",
};

const DARK_STYLES: Record<ChipVariant, string> = {
  ben: "bg-[rgba(62,214,168,0.15)] text-[#6EE7BE] border border-[rgba(62,214,168,0.28)]",
  red: "bg-[rgba(255,107,107,0.15)] text-[#FF9A9A] border border-[rgba(255,107,107,0.3)]",
  fine: "bg-[rgba(255,255,255,0.08)] text-[#C6CBE3] border border-[rgba(255,255,255,0.14)]",
  amb: "bg-[rgba(245,165,36,0.15)] text-[#FFCB73] border border-[rgba(245,165,36,0.28)]",
  soft: "bg-[rgba(124,136,255,0.18)] text-[#C3CAFF] border border-[rgba(160,170,255,0.18)]",
  ok: "bg-[rgba(67,227,208,0.14)] text-[#7FE9DC] border border-[rgba(67,227,208,0.22)]",
  warn: "bg-[rgba(245,165,36,0.16)] text-[#FFCB73] border border-[rgba(245,165,36,0.25)]",
};

export function Chip({
  variant = "soft",
  dark = false,
  sm = false,
  icon = false,
  children,
  className = "",
}: ChipProps) {
  const style = dark ? DARK_STYLES[variant] : LIGHT_STYLES[variant];
  const size = sm ? "text-[10.5px] px-2 py-1 gap-1" : "text-[11.5px] px-[11px] py-[5px] gap-1.5";

  let renderedIcon: React.ReactNode = null;
  if (icon === true) {
    const icSize = sm ? 11 : 12;
    if (variant === "ben" || variant === "ok") {
      renderedIcon = <Check size={icSize} strokeWidth={2.5} aria-hidden="true" />;
    } else if (variant === "red") {
      renderedIcon = <Flag size={icSize} strokeWidth={2.3} aria-hidden="true" />;
    } else if (variant === "fine" || variant === "amb") {
      renderedIcon = <FileText size={icSize} strokeWidth={2.2} aria-hidden="true" />;
    }
  } else if (icon) {
    renderedIcon = icon;
  }

  return (
    <span
      className={`inline-flex items-center rounded-full font-bold tracking-[0.005em] whitespace-nowrap leading-none ${style} ${size} ${className}`}
    >
      {renderedIcon}
      {children}
    </span>
  );
}
