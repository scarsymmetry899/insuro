"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { SampleBadge, DisclaimerNote } from "@/components/ui/Badges";
import { DEMO_POLICIES } from "@/lib/demo/seedData";
import { formatINR } from "@/lib/format";

export default function RealCoverValuePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const policy = DEMO_POLICIES.find((p) => p.id === id) ?? DEMO_POLICIES[0];

  const [bill, setBill] = useState(420000);
  const [roomRate, setRoomRate] = useState(8000);

  // Deterministic math preview (full engine in src/lib/cover-value/ in Phase 2)
  const roomCap = policy.default_sum_insured * 0.01;
  const hasCap = policy.id !== "optima-secure-5l";
  const propDeduction =
    hasCap && roomRate > roomCap
      ? Math.round(bill * (1 - roomCap / roomRate) * 0.84)
      : 0;
  const consumables = hasCap ? Math.round(bill * 0.063) : 0;
  const effectivePayout = Math.max(0, bill - propDeduction - consumables);
  const paidPct = Math.round((effectivePayout / Math.max(1, bill)) * 100);

  return (
    <PhoneShell
      theme="dark"
      bottomCta={
        <Link
          href={`/compare?ids=${policy.id},optima-secure-5l,arogya-plus-5l`}
          className="block"
        >
          <Button variant="aqua">Compare on real value</Button>
        </Link>
      }
    >
      <ScreenHeader
        dark
        title="Real Cover Value"
        subtitle={policy.display_name}
        backHref={`/policy/${policy.id}`}
        right={<SampleBadge label="Sample estimate" dark />}
      />

      {/* Big number comparison */}
      <GlassCard dark className="mb-3.5">
        <div className="flex items-end justify-between gap-3 mb-3">
          <div>
            <p className="text-[11px] font-bold text-white/60 uppercase tracking-wider">
              Effective payout
            </p>
            <p className="num text-[32px] font-extrabold text-aqua-light leading-none mt-1">
              {formatINR(effectivePayout)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-white/60">Hospital bill</p>
            <p className="num text-[16px] font-extrabold text-white">
              {formatINR(bill)}
            </p>
          </div>
        </div>

        {/* Stacked bar */}
        <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-white/10 mb-2">
          <div
            className="h-full bg-gradient-to-r from-aqua to-indigo transition-all"
            style={{ width: `${paidPct}%` }}
          />
          {propDeduction > 0 ? (
            <div
              className="h-full hatched-coral transition-all"
              style={{ width: `${Math.round((propDeduction / bill) * 100)}%` }}
            />
          ) : null}
          {consumables > 0 ? (
            <div
              className="h-full bg-warn transition-all"
              style={{ width: `${Math.round((consumables / bill) * 100)}%` }}
            />
          ) : null}
        </div>
        <p className="text-[11.5px] text-white/70">
          Policy pays <span className="font-extrabold text-white">{paidPct}%</span> · You pay{" "}
          <span className="font-extrabold text-[#FF9A9A] num">
            {formatINR(bill - effectivePayout)}
          </span>
        </p>
      </GlassCard>

      {/* Interactive scenario inputs */}
      <GlassCard dark className="mb-3.5 space-y-3">
        <div>
          <div className="flex justify-between text-[12px] font-bold mb-1">
            <span className="text-white/75">Knee surgery bill (Sample)</span>
            <span className="num text-white">{formatINR(bill)}</span>
          </div>
          <input
            type="range"
            min={100000}
            max={600000}
            step={10000}
            value={bill}
            onChange={(e) => setBill(Number(e.target.value))}
            className="w-full accent-[#43E3D0]"
          />
        </div>
        <div>
          <div className="flex justify-between text-[12px] font-bold mb-1">
            <span className="text-white/75">Room chosen / day</span>
            <span className="num text-white">{formatINR(roomRate)}</span>
          </div>
          <input
            type="range"
            min={4000}
            max={15000}
            step={1000}
            value={roomRate}
            onChange={(e) => setRoomRate(Number(e.target.value))}
            className="w-full accent-[#43E3D0]"
          />
        </div>
      </GlassCard>

      {/* Step-by-step maths */}
      <GlassCard dark className="space-y-2.5 mb-4">
        <p className="eyebrow text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/60">
          Step-by-step maths
        </p>
        <div className="flex justify-between text-[13px]">
          <span className="text-white/80">Total hospital bill</span>
          <span className="num font-bold text-white">{formatINR(bill)}</span>
        </div>
        <div className="flex justify-between text-[13px]">
          <span className="text-[#FF9A9A]">Room-rent proportionate cut (Cl. 3.1, p.8)</span>
          <span className="num font-bold text-[#FF9A9A]">-{formatINR(propDeduction)}</span>
        </div>
        <div className="flex justify-between text-[13px]">
          <span className="text-[#FFCB73]">Non-payable consumables (Cl. 5.4, p.18)</span>
          <span className="num font-bold text-[#FFCB73]">-{formatINR(consumables)}</span>
        </div>
        <div className="border-t border-white/15 pt-2 flex justify-between text-[14px] font-extrabold">
          <span className="text-white">Effective payout</span>
          <span className="num text-aqua-light">{formatINR(effectivePayout)}</span>
        </div>
      </GlassCard>

      <DisclaimerNote dark />
    </PhoneShell>
  );
}
