"use client";

import React from "react";
import Link from "next/link";
import { AlertTriangle, ChevronRight, FileUp, RefreshCw, ShieldAlert } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { Logo } from "@/components/ui/Logo";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Chip } from "@/components/ui/Chip";
import { SampleBadge } from "@/components/ui/Badges";
import { DEMO_CLAIM_2048, DEMO_POLICIES, DEMO_ROHAN } from "@/lib/demo/seedData";
import { formatLakhs } from "@/lib/format";

export default function HomeDashboardPage() {
  const familyFloater = DEMO_POLICIES[0];

  return (
    <PhoneShell theme="dark" showTabBar>
      {/* Top bar */}
      <div className="flex items-center justify-between pt-4 pb-4">
        <Logo dark size={32} />
        <div className="flex items-center gap-2">
          <SampleBadge label="Rohan · Sample" dark />
          <Link
            href="/superapp"
            className="text-[11px] font-bold text-aqua-light hover:underline"
          >
            Super-app
          </Link>
        </div>
      </div>

      {/* Protection Score Hero */}
      <GlassCard dark className="mb-3.5">
        <div className="flex items-center gap-4">
          <ScoreRing score={DEMO_ROHAN.protection_score} size={96} strokeWidth={8} dark />
          <div className="min-w-0 flex-1">
            <p className="eyebrow text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-aqua-light">
              Protection score
            </p>
            <h1 className="text-[20px] font-extrabold text-white tracking-[-0.02em] leading-tight mt-0.5">
              {DEMO_ROHAN.protection_label}
            </h1>
            <p className="text-[12px] text-white/65 mt-1">
              {DEMO_ROHAN.city} · Family of 4
            </p>
            <div className="flex flex-wrap gap-1.5 mt-2.5">
              <Chip variant="red" dark sm>
                No accident cover
              </Chip>
              <Chip variant="amb" dark sm>
                Low health cover
              </Chip>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Renewal alert */}
      <Link href="/renewals" className="block mb-3.5">
        <div className="rounded-[20px] px-4 py-3 bg-[rgba(245,165,36,0.14)] border border-[rgba(245,165,36,0.3)] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <RefreshCw size={17} className="text-[#FFCB73] shrink-0" />
            <div className="min-w-0">
              <p className="text-[13px] font-extrabold text-white truncate">
                {DEMO_ROHAN.renewalAlert.title}
              </p>
              <p className="text-[11px] text-[#FFCB73]">
                UPI AutoPay re-check ready · Tap to review
              </p>
            </div>
          </div>
          <ChevronRight size={17} className="text-white/60 shrink-0" />
        </div>
      </Link>

      {/* Live Claim Card */}
      <div className="mb-2 flex items-center justify-between">
        <span className="eyebrow text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/60">
          Active claim
        </span>
        <Link href="/claims/new" className="text-[11.5px] font-bold text-aqua-light">
          + New claim
        </Link>
      </div>

      <Link href={`/claims/${DEMO_CLAIM_2048.id}/documents`} className="block mb-4">
        <GlassCard dark>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <span className="num text-[12px] font-extrabold text-aqua-light">
                {DEMO_CLAIM_2048.claim_no}
              </span>
              <Chip variant="amb" dark sm>
                Step 3 / 5
              </Chip>
            </div>
            <span className="text-[11px] font-bold text-white/60">Cataract · Father</span>
          </div>
          <p className="text-[13.5px] font-bold text-white mb-2">
            Bill review in progress · Est. ₹32,000
          </p>
          <div className="flex items-center gap-2 text-[11.5px] text-[#FF9A9A] bg-danger/15 border border-danger/25 rounded-xl px-2.5 py-1.5">
            <AlertTriangle size={14} className="shrink-0" />
            <span>Action needed: Page 2 of final bill is blurry</span>
          </div>
        </GlassCard>
      </Link>

      {/* Saved Policies */}
      <div className="mb-2 flex items-center justify-between">
        <span className="eyebrow text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/60">
          Your policies
        </span>
        <Link
          href="/library?upload=1"
          className="inline-flex items-center gap-1 text-[11.5px] font-bold text-aqua-light"
        >
          <FileUp size={13} /> Upload PDF
        </Link>
      </div>

      <div className="space-y-2.5 mb-4">
        <Link href={`/policy/${familyFloater.id}`} className="block">
          <GlassCard dark className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={familyFloater.icon_3d}
                alt=""
                className="w-11 h-11 object-contain shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="text-[14px] font-extrabold text-white truncate">
                    {familyFloater.display_name}
                  </p>
                  <Chip variant="soft" dark sm>
                    {formatLakhs(familyFloater.default_sum_insured)}
                  </Chip>
                </div>
                <div className="flex items-center gap-1.5 mt-1">
                  <Chip variant="ben" dark sm icon>
                    {familyFloater.benefit_count}
                  </Chip>
                  <Chip variant="red" dark sm icon>
                    {familyFloater.red_flag_count} flags
                  </Chip>
                </div>
              </div>
            </div>
            <ScoreRing score={familyFloater.insuro_score} size={46} strokeWidth={5} dark />
          </GlassCard>
        </Link>

        {/* Quick module links */}
        <div className="grid grid-cols-2 gap-2.5">
          <Link href="/quote">
            <GlassCard dark className="py-3 px-3.5">
              <p className="text-[12.5px] font-extrabold text-white">Voice Quote</p>
              <p className="text-[11px] text-white/60">Hindi · Telugu · English</p>
            </GlassCard>
          </Link>
          <Link href="/family">
            <GlassCard dark className="py-3 px-3.5">
              <p className="text-[12.5px] font-extrabold text-white">Family Health</p>
              <p className="text-[11px] text-white/60">Warangal cashless list</p>
            </GlassCard>
          </Link>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-white/50">
        <ShieldAlert size={13} />
        <span>All demo records are fictional samples.</span>
      </div>
    </PhoneShell>
  );
}
