"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mic, Send, Check, AlertTriangle, FileCheck2 } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { HeroCard, GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { DisclaimerNote } from "@/components/ui/Badges";
import { DEMO_CLAIM_2048 } from "@/lib/demo/seedData";
import { formatINR } from "@/lib/format";

export default function ClaimHelperNewPage() {
  const [input, setInput] = useState(DEMO_CLAIM_2048.description);
  const claim = DEMO_CLAIM_2048;

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link href={`/claims/${claim.id}/documents`} className="block">
          <Button variant="pri">
            <FileCheck2 size={18} /> Check documents &amp; track
          </Button>
        </Link>
      }
    >
      <ScreenHeader
        title="Claim Helper"
        subtitle="Tell me what happened"
        backHref="/"
      />

      {/* Input box */}
      <GlassCard className="mb-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Speak claim issue"
            className="w-10 h-10 rounded-xl bg-indigo text-white flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Mic size={17} />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Describe what happened..."
            className="flex-1 text-[13.5px] font-semibold text-ink bg-transparent focus:outline-none"
          />
          <button
            type="button"
            aria-label="Analyse claim"
            className="w-9 h-9 rounded-xl bg-[#EEF0FF] text-indigo-600 flex items-center justify-center shrink-0 cursor-pointer"
          >
            <Send size={15} />
          </button>
        </div>
      </GlassCard>

      {/* Hero Assessment */}
      <HeroCard className="mb-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <Chip variant="amb" dark sm>
            Partly covered
          </Chip>
          <span className="text-[11.5px] font-bold text-white/70">
            {claim.policy_name}
          </span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] text-white/65 uppercase font-bold tracking-wider">
              Estimated payout
            </p>
            <p className="num text-[30px] font-extrabold text-aqua-light leading-none mt-1">
              {formatINR(claim.estimated_payout)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-white/65">You may pay</p>
            <p className="num text-[15px] font-extrabold text-[#FFCB73]">
              ~{formatINR(claim.user_may_pay)}
            </p>
          </div>
        </div>
        <p className="text-[12.5px] text-white/85 leading-snug">
          {claim.covered_reason}
        </p>
      </HeroCard>

      {/* Included & Watchouts */}
      <GlassCard className="mb-3 space-y-2">
        <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-ok">
          What&apos;s included
        </p>
        {claim.included.map((item) => (
          <div key={item} className="flex items-start gap-2 text-[12.5px] text-ink">
            <Check size={15} className="text-ok shrink-0 mt-0.5" />
            <span>{item}</span>
          </div>
        ))}
      </GlassCard>

      <GlassCard className="mb-3 space-y-2">
        <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-warn">
          Watch-outs
        </p>
        {claim.watchouts.map((w, i) => (
          <div key={i} className="flex items-start gap-2 text-[12.5px] text-ink-2">
            <AlertTriangle size={14} className="text-warn shrink-0 mt-0.5" />
            <span>
              {w.text}{" "}
              <strong className="text-ink">
                (Cl. {w.clause_no}, p.{w.page})
              </strong>
            </span>
          </div>
        ))}
      </GlassCard>

      {/* Best way to proceed */}
      <GlassCard className="mb-4 space-y-2">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-indigo-600">
            Best way to proceed
          </p>
          <Chip variant="soft" sm>
            Cashless
          </Chip>
        </div>
        <ol className="space-y-1.5 text-[12.5px] text-ink-2 list-decimal list-inside">
          {claim.best_way.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </GlassCard>

      <DisclaimerNote />
    </PhoneShell>
  );
}
