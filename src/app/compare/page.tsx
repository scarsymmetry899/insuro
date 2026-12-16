"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ChevronLeft, Check, X, Sparkles, Plus } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard, HeroCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { DisclaimerNote } from "@/components/ui/Badges";
import { ALL_SEED_POLICIES } from "@/lib/demo/catalog";
import { computeRealCoverValue } from "@/lib/cover-value/engine";
import { formatINR } from "@/lib/format";

function formatShortLakhs(amount: number): string {
  const l = amount / 100000;
  return `₹${l.toFixed(2)}L`;
}

function CompareInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idsParam =
    searchParams.get("ids") ||
    "family-floater-care,optima-secure-5l,arogya-plus-5l";
  const ids = idsParam.split(",").filter(Boolean).slice(0, 3);

  const selected = ids
    .map((id) => ALL_SEED_POLICIES.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const policies =
    selected.length >= 2
      ? selected
      : [ALL_SEED_POLICIES[0], ALL_SEED_POLICIES[1], ALL_SEED_POLICIES[2]];

  const entries = policies.map((p) => {
    const value = computeRealCoverValue(p, "knee", 420000, 8000, 35);
    const hasRoomCap = p.clauses.some(
      (c) => c.type === "red_flag" && /room/i.test(c.title)
    );
    const hasCopay = p.clauses.some(
      (c) => c.type === "red_flag" && /co-pay|copay/i.test(c.title)
    );
    return { policy: p, value, hasRoomCap, hasCopay };
  });

  const maxPayout = Math.max(...entries.map((e) => e.value.effectivePayout));
  const bestEntry =
    entries.find((e) => e.value.effectivePayout === maxPayout) ?? entries[0];
  const baseEntry = entries[0];
  const payoutDelta = bestEntry.value.effectivePayout - baseEntry.value.effectivePayout;
  const premiumDelta = bestEntry.policy.premium_from - baseEntry.policy.premium_from;

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="flex items-center gap-2.5">
          <Link href="/quote" className="flex-1 block">
            <Button variant="pri">Get a locked quote by voice</Button>
          </Link>
          <Link
            href="/library"
            aria-label="Add or switch policies"
            className="w-14 h-14 rounded-[18px] bg-white border border-[#E1E5F2] shadow-[0_6px_16px_-10px_rgba(18,26,80,0.3)] flex items-center justify-center text-indigo-600 hover:bg-indigo-soft transition-colors shrink-0"
          >
            <Plus size={20} />
          </Link>
        </div>
      }
    >
      {/* Curved dark navy header matching 07_compare */}
      <div
        className="-mx-5 -mt-2 px-5 pt-4 pb-12 rounded-b-[36px] text-white"
        style={{
          background:
            "radial-gradient(80% 80% at 85% 0%, rgba(91,104,255,.75), transparent 60%), radial-gradient(60% 60% at 0% 40%, rgba(67,227,208,.28), transparent 65%), linear-gradient(170deg, #0A0F2C, #121A4A 70%, #18225E)",
        }}
      >
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => router.push("/library")}
            aria-label="Go back"
            className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>
          <div className="text-center min-w-0 flex-1">
            <h1 className="text-[17px] font-extrabold tracking-[-0.02em] text-white truncate">
              Compare
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              Health · ₹5 lakh · sample
            </p>
          </div>
          <LogoMark size={34} />
        </header>
      </div>

      {/* Consistent R3 spacing: 12px vertical rhythm */}
      <div className="-mt-8 space-y-3 mb-4">
        {/* Unified comparison matrix card */}
        <GlassCard className="p-0 overflow-hidden">
          {/* Policy header row */}
          <div className="grid grid-cols-[1.05fr_repeat(3,1fr)] items-end gap-1.5 px-3.5 pt-4 pb-3 bg-gradient-to-b from-[#E5E8F5]/70 to-transparent border-b border-line">
            <div />
            {entries.map(({ policy: p, value }) => {
              const isBest = value.effectivePayout === maxPayout;
              return (
                <div key={p.id} className="text-center min-w-0">
                  {isBest ? (
                    <span className="inline-block px-2 py-0.5 rounded-full bg-aqua text-[#04141A] text-[9px] font-extrabold uppercase tracking-wider mb-1">
                      Best value
                    </span>
                  ) : null}
                  <p
                    className={`text-[11.5px] font-extrabold leading-tight line-clamp-2 ${
                      isBest ? "text-indigo-600" : "text-ink"
                    }`}
                  >
                    {p.display_name}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Score rings */}
          <div className="grid grid-cols-[1.05fr_repeat(3,1fr)] items-center gap-1.5 px-3.5 py-3 border-b border-line">
            <span className="text-[11.5px] font-bold text-ink-2">Insuro Score</span>
            {entries.map(({ policy: p }) => (
              <div key={p.id} className="flex justify-center">
                <ScoreRing score={p.insuro_score} size={44} strokeWidth={4.5} />
              </div>
            ))}
          </div>

          {/* Knee surgery payout bars */}
          <div className="grid grid-cols-[1.05fr_repeat(3,1fr)] items-center gap-1.5 px-3.5 py-3 border-b border-line">
            <span className="text-[11.5px] font-bold text-ink-2 leading-tight">
              Knee surgery payout*
            </span>
            {entries.map(({ policy: p, value }) => {
              const isBest = value.effectivePayout === maxPayout;
              const pct = Math.max(
                28,
                Math.min(100, Math.round((value.effectivePayout / 420000) * 100))
              );
              return (
                <div key={p.id} className="flex flex-col items-center gap-1">
                  <div className="w-8 h-11 rounded-lg bg-[#E9ECF7] flex items-end overflow-hidden p-0.5">
                    <div
                      className={`w-full rounded-md ${
                        isBest
                          ? "bg-gradient-to-t from-[#16B5A4] to-[#43E3D0]"
                          : value.effectivePayout >= 250000
                            ? "bg-gradient-to-t from-[#F5A524] to-[#FFC864]"
                            : "bg-gradient-to-t from-[#E5484D] to-[#FF8A8F]"
                      }`}
                      style={{ height: `${pct}%` }}
                    />
                  </div>
                  <span
                    className={`num text-[12px] font-extrabold ${
                      isBest
                        ? "text-[#0B7A55]"
                        : value.effectivePayout >= 250000
                          ? "text-ink"
                          : "text-[#C2323A]"
                    }`}
                  >
                    {formatShortLakhs(value.effectivePayout)}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Red flags */}
          <div className="grid grid-cols-[1.05fr_repeat(3,1fr)] items-center gap-1.5 px-3.5 py-2.5 border-b border-line">
            <span className="text-[11.5px] font-bold text-ink-2">Red flags</span>
            {entries.map(({ policy: p }) => (
              <div key={p.id} className="flex justify-center">
                <span
                  className={`num w-7 h-7 rounded-full flex items-center justify-center text-[11.5px] font-extrabold ${
                    p.red_flag_count <= 2
                      ? "bg-[#E2F7EF] text-[#0B7A55]"
                      : "bg-[#FFECEE] text-[#C2323A]"
                  }`}
                >
                  {p.red_flag_count}
                </span>
              </div>
            ))}
          </div>

          {/* No room cap */}
          <div className="grid grid-cols-[1.05fr_repeat(3,1fr)] items-center gap-1.5 px-3.5 py-2.5 border-b border-line">
            <span className="text-[11.5px] font-bold text-ink-2">No room cap</span>
            {entries.map(({ policy: p, hasRoomCap }) => (
              <div key={p.id} className="flex justify-center">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    !hasRoomCap
                      ? "bg-[#E2F7EF] text-[#0B7A55]"
                      : "bg-[#FFECEE] text-[#C2323A]"
                  }`}
                >
                  {!hasRoomCap ? <Check size={13} strokeWidth={2.5} /> : <X size={13} strokeWidth={2.5} />}
                </span>
              </div>
            ))}
          </div>

          {/* No co-pay */}
          <div className="grid grid-cols-[1.05fr_repeat(3,1fr)] items-center gap-1.5 px-3.5 py-2.5 border-b border-line">
            <span className="text-[11.5px] font-bold text-ink-2">No co-pay</span>
            {entries.map(({ policy: p, hasCopay }) => (
              <div key={p.id} className="flex justify-center">
                <span
                  className={`w-6 h-6 rounded-full flex items-center justify-center ${
                    !hasCopay
                      ? "bg-[#E2F7EF] text-[#0B7A55]"
                      : "bg-[#FFECEE] text-[#C2323A]"
                  }`}
                >
                  {!hasCopay ? <Check size={13} strokeWidth={2.5} /> : <X size={13} strokeWidth={2.5} />}
                </span>
              </div>
            ))}
          </div>

          {/* Benefits */}
          <div className="grid grid-cols-[1.05fr_repeat(3,1fr)] items-center gap-1.5 px-3.5 py-2.5 border-b border-line">
            <span className="text-[11.5px] font-bold text-ink-2">Benefits</span>
            {entries.map(({ policy: p }) => (
              <span
                key={p.id}
                className="num text-center text-[12.5px] font-extrabold text-ink"
              >
                {p.benefit_count}
              </span>
            ))}
          </div>

          {/* Premium / yr */}
          <div className="grid grid-cols-[1.05fr_repeat(3,1fr)] items-center gap-1.5 px-3.5 py-3">
            <span className="text-[11.5px] font-bold text-ink-2">Premium / yr</span>
            {entries.map(({ policy: p }) => (
              <span
                key={p.id}
                className="num text-center text-[12px] font-extrabold text-ink"
              >
                {formatINR(p.premium_from)}
              </span>
            ))}
          </div>
        </GlassCard>

        {/* Best value delta callout */}
        {bestEntry.policy.id !== baseEntry.policy.id && payoutDelta > 0 ? (
          <HeroCard className="flex items-center gap-3 p-3.5">
            <div className="w-10 h-10 rounded-[13px] bg-aqua flex items-center justify-center text-[#04141A] shrink-0">
              <Sparkles size={18} />
            </div>
            <p className="text-[12.5px] text-white/90 leading-snug">
              <span className="font-extrabold text-white">
                {bestEntry.policy.display_name}:
              </span>{" "}
              {premiumDelta >= 0 ? `+${formatINR(premiumDelta)}/yr` : `${formatINR(premiumDelta)}/yr`},{" "}
              <span className="font-extrabold text-aqua-light">
                +{formatINR(payoutDelta)}
              </span>{" "}
              on knee surgery
            </p>
          </HeroCard>
        ) : null}

        <DisclaimerNote />
      </div>
    </PhoneShell>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-navy-950" />}>
      <CompareInner />
    </Suspense>
  );
}
