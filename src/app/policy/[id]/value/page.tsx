"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { SampleBadge, DisclaimerNote } from "@/components/ui/Badges";
import { findPolicySync } from "@/lib/demo/policyLookup";
import {
  SCENARIOS,
  computeRealCoverValue,
  type ScenarioKey,
} from "@/lib/cover-value/engine";
import { formatINR } from "@/lib/format";

export default function RealCoverValuePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const policy = findPolicySync(id);

  const [scenario, setScenario] = useState<ScenarioKey>("knee");
  const [bill, setBill] = useState(SCENARIOS.knee.defaultBill);
  const [roomRate, setRoomRate] = useState(SCENARIOS.knee.defaultRoomRate);

  const selectScenario = (key: ScenarioKey) => {
    setScenario(key);
    setBill(SCENARIOS[key].defaultBill);
    setRoomRate(SCENARIOS[key].defaultRoomRate);
  };

  const result = computeRealCoverValue(policy, scenario, bill, roomRate, 35);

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

      {/* Scenario pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-2.5">
        {(Object.keys(SCENARIOS) as ScenarioKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => selectScenario(key)}
            className={`px-3 py-1.5 rounded-full text-[11.5px] font-bold whitespace-nowrap cursor-pointer ${
              scenario === key
                ? "bg-aqua text-[#04141A]"
                : "bg-white/[0.08] text-white/75"
            }`}
          >
            {SCENARIOS[key].label}
          </button>
        ))}
      </div>

      {/* Big number comparison */}
      <GlassCard dark className="mb-3.5">
        <div className="flex items-end justify-between gap-3 mb-3">
          <div>
            <p className="text-[11px] font-bold text-white/60 uppercase tracking-wider">
              Effective payout
            </p>
            <p className="num text-[32px] font-extrabold text-aqua-light leading-none mt-1">
              {formatINR(result.effectivePayout)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-white/60">Hospital bill</p>
            <p className="num text-[16px] font-extrabold text-white">
              {formatINR(result.billAmount)}
            </p>
          </div>
        </div>

        {/* Stacked bar */}
        <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-white/10 mb-2">
          <div
            className="h-full bg-gradient-to-r from-aqua to-indigo transition-all"
            style={{ width: `${result.paidPct}%` }}
          />
          {result.userMayPay > 0 ? (
            <div
              className="h-full hatched-coral transition-all"
              style={{ width: `${100 - result.paidPct}%` }}
            />
          ) : null}
        </div>
        <p className="text-[11.5px] text-white/70">
          Policy pays <span className="font-extrabold text-white">{result.paidPct}%</span> · You pay{" "}
          <span className="font-extrabold text-[#FF9A9A] num">
            {formatINR(result.userMayPay)}
          </span>
        </p>
      </GlassCard>

      {/* Interactive scenario inputs */}
      <GlassCard dark className="mb-3.5 space-y-3">
        <div>
          <div className="flex justify-between text-[12px] font-bold mb-1">
            <span className="text-white/75">{SCENARIOS[scenario].label} bill (Sample)</span>
            <span className="num text-white">{formatINR(bill)}</span>
          </div>
          <input
            type="range"
            min={30000}
            max={600000}
            step={5000}
            value={bill}
            onChange={(e) => setBill(Number(e.target.value))}
            className="w-full accent-[#43E3D0]"
          />
        </div>
        {!SCENARIOS[scenario].isDayCare ? (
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
        ) : null}
      </GlassCard>

      {/* Step-by-step maths */}
      <GlassCard dark className="space-y-2.5 mb-4">
        <p className="eyebrow text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/60">
          Step-by-step maths
        </p>
        <div className="flex justify-between text-[13px]">
          <span className="text-white/80">Total hospital bill</span>
          <span className="num font-bold text-white">{formatINR(result.billAmount)}</span>
        </div>
        {result.deductions.map((d, idx) => (
          <div key={idx} className="flex justify-between gap-2 text-[12.5px]">
            <span className="text-[#FF9A9A]">
              {d.label}
              {d.clause_no ? ` (Cl. ${d.clause_no}, p.${d.page})` : ""}
            </span>
            <span className="num font-bold text-[#FF9A9A] shrink-0">
              -{formatINR(d.amount)}
            </span>
          </div>
        ))}
        <div className="border-t border-white/15 pt-2 flex justify-between text-[14px] font-extrabold">
          <span className="text-white">Effective payout</span>
          <span className="num text-aqua-light">{formatINR(result.effectivePayout)}</span>
        </div>
      </GlassCard>

      <DisclaimerNote dark />
    </PhoneShell>
  );
}
