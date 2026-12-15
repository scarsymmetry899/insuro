import React from "react";
import { Info } from "lucide-react";

export function SimulatedBadge({
  label = "Simulated",
  dark = false,
  className = "",
}: {
  label?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] ${
        dark
          ? "bg-white/10 text-white/75 border border-white/15"
          : "bg-[#EEF0FF] text-[#3340C9] border border-[#D9DEFF]"
      } ${className}`}
    >
      {label}
    </span>
  );
}

export function SampleBadge({
  label = "Sample",
  dark = false,
  className = "",
}: {
  label?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.06em] ${
        dark
          ? "bg-[rgba(245,165,36,0.16)] text-[#FFCB73] border border-[rgba(245,165,36,0.28)]"
          : "bg-[#FFF3DC] text-[#9A6208] border border-[#F8E1B0]"
      } ${className}`}
    >
      {label}
    </span>
  );
}

export function HonestyBanner({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`flex items-start gap-2 rounded-2xl px-3.5 py-2.5 text-[11.5px] leading-snug ${
        dark
          ? "bg-white/[0.06] text-white/70 border border-white/10"
          : "bg-white/70 text-ink-2 border border-line"
      }`}
    >
      <Info size={14} className="shrink-0 mt-0.5 opacity-75" aria-hidden="true" />
      <span>Library is growing; always verify with the insurer&apos;s latest wording.</span>
    </div>
  );
}

export function DisclaimerNote({
  dark = false,
  text = "AI-assisted summary. Not financial or legal advice.",
}: {
  dark?: boolean;
  text?: string;
}) {
  return (
    <p
      className={`text-[11px] font-medium leading-snug text-center ${
        dark ? "text-white/50" : "text-muted"
      }`}
    >
      {text}
    </p>
  );
}
