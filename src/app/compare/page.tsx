"use client";

import React from "react";
import Link from "next/link";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { SampleBadge, DisclaimerNote } from "@/components/ui/Badges";
import { DEMO_POLICIES } from "@/lib/demo/seedData";
import { formatINR } from "@/lib/format";

export default function ComparePage() {
  const policies = [DEMO_POLICIES[1], DEMO_POLICIES[0], DEMO_POLICIES[2]];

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
        subtitle="₹5L Family Floater · Knee surgery"
        backHref="/library"
        right={<SampleBadge />}
      />

      <div className="space-y-3 mb-4">
        {policies.map((p, idx) => {
          const isBest = idx === 0;
          const payout = p.id === "optima-secure-5l" ? 420000 : p.id === "family-floater-care" ? 261500 : 198000;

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
                    {formatINR(payout)}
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
                {p.id === "optima-secure-5l"
                  ? "No room-rent cap & consumables covered — pays ₹1.58L more on a ₹4.2L surgery."
                  : p.id === "family-floater-care"
                    ? "Good day-care & restore, but 1% room cap cuts payouts in private rooms."
                    : "Lowest premium, but 1% room cap + 20% co-pay heavily cuts payouts."}
              </p>
            </GlassCard>
          );
        })}
      </div>

      <DisclaimerNote />
    </PhoneShell>
  );
}
