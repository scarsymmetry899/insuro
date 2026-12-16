"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Pencil, Scale, Shield } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { SampleBadge, DisclaimerNote } from "@/components/ui/Badges";
import { findPolicySync } from "@/lib/demo/policyLookup";
import {
  SCENARIOS,
  computeRealCoverValue,
  type ScenarioKey,
} from "@/lib/cover-value/engine";
import { formatINR, formatLakhs } from "@/lib/format";

const SHORT_LABEL: Record<ScenarioKey, string> = {
  cataract: "Cataract",
  knee: "Knee",
  dengue: "Dengue",
  heart: "Heart",
};

const SCENARIO_ORDER: ScenarioKey[] = ["cataract", "knee", "dengue", "heart"];

const DEDUCTION_COLORS = [
  { bar: "hatched-coral", dot: "bg-[#FF7A7A]", text: "text-[#FF9A9A]" },
  { bar: "bg-[#F5A524]", dot: "bg-[#F5A524]", text: "text-[#FFCB73]" },
  { bar: "bg-[#A5AEFF]", dot: "bg-[#A5AEFF]", text: "text-[#C3CAFF]" },
];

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
  const [showSliders, setShowSliders] = useState(false);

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
        <div className="flex items-center gap-2.5">
          <Link
            href={`/compare?ids=${policy.id},optima-secure-5l,arogya-plus-5l`}
            className="flex-1"
          >
            <Button variant="aqua">
              <Scale size={17} strokeWidth={2.3} />
              <span>Compare on real value</span>
            </Button>
          </Link>
          <button
            type="button"
            onClick={() => setShowSliders((v) => !v)}
            aria-label="Edit hospital bill and room rate"
            className={`w-[54px] h-[54px] rounded-[18px] border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              showSliders
                ? "bg-indigo border-indigo-400 text-white"
                : "bg-white/[0.08] border-white/15 text-white/85 hover:text-white"
            }`}
          >
            <Pencil size={18} />
          </button>
        </div>
      }
    >
      {/* Centered Header */}
      <header className="flex items-center justify-between gap-2 pt-3 pb-4">
        <Link
          href={`/policy/${policy.id}`}
          aria-label="Back to policy X-ray"
          className="w-10 h-10 rounded-[14px] bg-white/[0.08] border border-white/[0.14] flex items-center justify-center text-white shrink-0"
        >
          <ChevronLeft size={20} />
        </Link>
        <div className="text-center min-w-0">
          <h1 className="text-[18px] font-extrabold text-white tracking-[-0.02em] leading-tight truncate">
            Real Cover Value
          </h1>
          <p className="text-[11.5px] font-semibold text-white/60 truncate mt-0.5">
            {policy.display_name}
            {policy.is_demo_fictional ? " · sample" : ""}
          </p>
        </div>
        <Link
          href={`/policy/${policy.id}`}
          aria-label="Policy details"
          className="w-10 h-10 rounded-[14px] flex items-center justify-center text-white shrink-0 shadow-[0_8px_20px_-6px_rgba(75,91,255,0.65)]"
          style={{
            background: "linear-gradient(135deg, #6B78FF 0%, #4B5BFF 100%)",
          }}
        >
          <Shield size={18} strokeWidth={2.2} />
        </Link>
      </header>

      {/* Hero Comparison Card */}
      <div
        className="rounded-[24px] p-4 mb-4 border border-white/15"
        style={{
          background:
            "linear-gradient(155deg, rgba(75,91,255,0.26) 0%, rgba(18,26,74,0.82) 60%, rgba(12,18,52,0.92) 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.18), 0 20px 40px -20px rgba(0,0,0,0.7)",
        }}
      >
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className="text-[10.5px] font-extrabold uppercase tracking-[0.12em] text-white/65 truncate">
            {SCENARIOS[scenario].label} · {formatLakhs(result.billAmount)} bill
          </span>
          <SampleBadge label="Sample estimate" dark />
        </div>

        <div className="flex items-end justify-between gap-3 mb-3">
          <div>
            <p className="text-[11px] font-semibold text-white/65">
              Sum insured
            </p>
            <p className="num text-[24px] font-extrabold text-white leading-tight mt-0.5">
              {formatINR(policy.default_sum_insured)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] font-bold text-[#FFCB73]">
              Actually pays
            </p>
            <p className="num text-[27px] font-extrabold text-[#FFCB73] leading-tight mt-0.5">
              {formatINR(result.effectivePayout)}
            </p>
          </div>
        </div>

        {/* Multi-segment stacked bar */}
        <div className="h-4 w-full rounded-full overflow-hidden flex bg-white/10 mb-3">
          <div
            className="h-full bg-aqua transition-all"
            style={{ width: `${result.paidPct}%` }}
          />
          {result.deductions.map((d, idx) => {
            const pct =
              result.billAmount > 0
                ? Math.max(2, Math.round((d.amount / result.billAmount) * 100))
                : 0;
            const color = DEDUCTION_COLORS[idx % DEDUCTION_COLORS.length];
            return (
              <div
                key={`${d.label}-${idx}`}
                className={`h-full ${color.bar} border-l border-[#0A0F2C]/60 transition-all`}
                style={{ width: `${pct}%` }}
              />
            );
          })}
        </div>

        {/* Legend dots */}
        <div className="flex flex-wrap gap-x-3 gap-y-1.5 text-[11px] text-white/80">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-aqua" />
            <span>Paid {formatLakhs(result.effectivePayout)}</span>
          </span>
          {result.deductions.map((d, idx) => {
            const color = DEDUCTION_COLORS[idx % DEDUCTION_COLORS.length];
            return (
              <span
                key={`${d.label}-${idx}`}
                className="inline-flex items-center gap-1.5"
              >
                <span className={`w-2 h-2 rounded-full ${color.dot}`} />
                <span className="truncate max-w-[160px]">
                  {d.label} –{formatINR(d.amount)}
                </span>
              </span>
            );
          })}
        </div>
      </div>

      {/* Payout by scenario (4-column grid) */}
      <div className="flex items-center justify-between mb-2.5">
        <h2 className="text-[14.5px] font-extrabold text-white">
          Payout by scenario
        </h2>
        <span className="text-[11.5px] font-semibold text-white/55">
          % of bill paid
        </span>
      </div>

      <div className="grid grid-cols-4 gap-2 mb-4">
        {SCENARIO_ORDER.map((key) => {
          const spec = SCENARIOS[key];
          const scenRes = computeRealCoverValue(
            policy,
            key,
            spec.defaultBill,
            spec.defaultRoomRate,
            35
          );
          const active = scenario === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => selectScenario(key)}
              className={`rounded-2xl p-2 border text-center flex flex-col items-center gap-1.5 transition-all cursor-pointer ${
                active
                  ? "bg-indigo/25 border-indigo-400/55 shadow-[0_10px_24px_-12px_rgba(75,91,255,0.75)]"
                  : "bg-white/[0.06] border-white/12 hover:bg-white/[0.1]"
              }`}
            >
              <ScoreRing
                score={scenRes.paidPct}
                size={48}
                strokeWidth={5}
                dark
                label={`${scenRes.paidPct}%`}
              />
              <span className="text-[11px] font-bold text-white/85 leading-tight">
                {SHORT_LABEL[key]}
              </span>
              <span
                className={`num text-[11px] font-extrabold leading-tight ${
                  scenRes.paidPct >= 80 ? "text-aqua-light" : "text-[#FFCB73]"
                }`}
              >
                {formatINR(scenRes.effectivePayout)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Interactive sliders (toggled by pencil or breakdown chevron) */}
      {showSliders ? (
        <GlassCard dark className="p-4 mb-3.5 space-y-3">
          <div>
            <div className="flex justify-between text-[12px] font-bold mb-1">
              <span className="text-white/75">
                {SCENARIOS[scenario].label} bill (Sample)
              </span>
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
      ) : null}

      {/* Breakdown Card */}
      <GlassCard dark className="p-4 mb-3.5 space-y-2.5">
        <button
          type="button"
          onClick={() => setShowSliders((v) => !v)}
          className="w-full flex items-center justify-between text-left cursor-pointer"
        >
          <span className="text-[14.5px] font-extrabold text-white">
            {SHORT_LABEL[scenario]} · breakdown
          </span>
          <ChevronRight size={16} className="text-white/60" />
        </button>

        <div className="space-y-2.5 pt-1">
          <div className="grid grid-cols-[1fr_90px_auto] items-center gap-2.5 text-[12.5px]">
            <span className="text-white/80 truncate">Hospital bill</span>
            <div className="h-2 rounded-full bg-white/10 overflow-hidden">
              <div className="h-full w-full rounded-full bg-white" />
            </div>
            <span className="num font-bold text-white text-right">
              {formatINR(result.billAmount)}
            </span>
          </div>

          {result.deductions.map((d, idx) => {
            const pct =
              result.billAmount > 0
                ? Math.max(8, Math.round((d.amount / result.billAmount) * 100))
                : 0;
            const color = DEDUCTION_COLORS[idx % DEDUCTION_COLORS.length];
            return (
              <div
                key={`${d.label}-${idx}`}
                className="grid grid-cols-[1fr_90px_auto] items-center gap-2.5 text-[12px]"
              >
                <span className="text-white/70 truncate">
                  {d.label}
                  {d.clause_no ? ` (Cl. ${d.clause_no}, p.${d.page})` : ""}
                </span>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full ${color.dot}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className={`num font-bold text-right ${color.text}`}>
                  –{formatINR(d.amount)}
                </span>
              </div>
            );
          })}
        </div>

        <div className="border-t border-white/12 pt-2.5 flex items-center justify-between text-[14.5px] font-extrabold">
          <span className="text-white">Effective payout</span>
          <span className="num text-aqua-light">
            {formatINR(result.effectivePayout)}
          </span>
        </div>
      </GlassCard>

      <DisclaimerNote dark />
    </PhoneShell>
  );
}
