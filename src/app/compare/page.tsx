"use client";

import React, { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { SampleBadge, DisclaimerNote } from "@/components/ui/Badges";
import { ALL_SEED_POLICIES } from "@/lib/demo/catalog";
import { computeRealCoverValue } from "@/lib/cover-value/engine";
import { formatINR } from "@/lib/format";

function CompareInner() {
  const searchParams = useSearchParams();
  const idsParam = searchParams.get("ids") || "optima-secure-5l,family-floater-care,arogya-plus-5l";
  const ids = idsParam.split(",").filter(Boolean).slice(0, 3);

  const selected = ids
    .map((id) => ALL_SEED_POLICIES.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const policies = selected.length >= 2 ? selected : [ALL_SEED_POLICIES[1], ALL_SEED_POLICIES[0], ALL_SEED_POLICIES[2]];

  const ranked = [...policies]
    .map((p) => ({
      policy: p,
      value: computeRealCoverValue(p, "knee", 420000, 8000, 35),
    }))
    .sort((a, b) => b.value.effectivePayout - a.value.effectivePayout);

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link href="/quote" className="block">
          <Button variant="aqua">Get a locked quote by voice</Button>
        </Link>
      }
    >
      <ScreenHeader
        title="Compare on Real Value"
        subtitle="₹5L Family Floater · ₹4.2L Knee surgery"
        backHref="/library"
        right={<SampleBadge />}
      />

      <div className="space-y-3 mb-4">
        {ranked.map(({ policy: p, value }, idx) => {
          const isBest = idx === 0;
          return (
            <GlassCard
              key={p.id}
              className={`space-y-2.5 ${
                isBest ? "ring-2 ring-aqua-600/60 bg-white/90" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h2 className="text-[15px] font-extrabold text-ink truncate">
                      {p.display_name}
                    </h2>
                    {isBest ? (
                      <Chip variant="ben" sm>
                        Best Value
                      </Chip>
                    ) : null}
                  </div>
                  <p className="text-[11.5px] text-muted">{p.insurer}</p>
                </div>
                <ScoreRing score={p.insuro_score} size={48} strokeWidth={5} />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-line text-center">
                <div>
                  <p className="text-[10.5px] font-bold text-muted">₹4.2L Payout</p>
                  <p className="num text-[14px] font-extrabold text-ink">
                    {formatINR(value.effectivePayout)}
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] font-bold text-muted">Red flags</p>
                  <p className="num text-[14px] font-extrabold text-danger">
                    {p.red_flag_count}
                  </p>
                </div>
                <div>
                  <p className="text-[10.5px] font-bold text-muted">Premium/yr</p>
                  <p className="num text-[14px] font-extrabold text-ink">
                    {formatINR(p.premium_from)}
                  </p>
                </div>
              </div>

              <p className="text-[12px] text-ink-2 bg-paper rounded-xl px-3 py-2">
                {p.verdict}
              </p>
            </GlassCard>
          );
        })}
      </div>

      <DisclaimerNote />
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
