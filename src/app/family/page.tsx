"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, Volume2 } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { SampleBadge } from "@/components/ui/Badges";
import { DEMO_ROHAN, WARANGAL_HOSPITALS } from "@/lib/demo/seedData";
import { formatLakhs } from "@/lib/format";

export default function FamilyHealthTier2Page() {
  const [si, setSi] = useState(500000);

  const speakTelugu = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(
        "ఈ ఫ్యామిలీ హెల్త్ ప్లాన్ వరంగల్‌లోని క్యాష్‌లెస్ ఆసుపత్రులలో మీ కుటుంబానికి ₹5 లక్షల రక్షణ ఇస్తుంది."
      );
      utter.lang = "te-IN";
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link href="/quote" className="block">
          <Button variant="aqua">See locked price</Button>
        </Link>
      }
    >
      <ScreenHeader
        title="Family Health"
        subtitle="Tier 2 · Warangal"
        backHref="/"
        right={<SampleBadge />}
      />

      {/* Family builder */}
      <GlassCard className="mb-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
            Members covered
          </p>
          <span className="text-[11.5px] font-bold text-indigo-600">4 members</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {DEMO_ROHAN.family.map((m) => (
            <Chip key={m.id} variant="soft" sm>
              {m.relation} ({m.age})
            </Chip>
          ))}
        </div>

        <div className="pt-2 border-t border-line flex items-center justify-between gap-2">
          <span className="text-[12.5px] font-bold text-ink">Sum Insured</span>
          <div className="flex gap-1.5">
            {[500000, 1000000, 1500000].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setSi(v)}
                className={`px-3 py-1 rounded-full text-[11.5px] font-extrabold cursor-pointer ${
                  si === v
                    ? "bg-indigo text-white"
                    : "bg-paper text-ink-2 border border-line"
                }`}
              >
                {formatLakhs(v)}
              </button>
            ))}
          </div>
        </div>
      </GlassCard>

      {/* Telugu family explainer */}
      <GlassCard className="mb-3 flex items-center justify-between gap-3">
        <div>
          <p className="text-[13.5px] font-extrabold text-ink">
            Explain this plan to my family
          </p>
          <p className="te text-[12px] text-ink-2 mt-0.5">
            తెలుగులో వినండి · Listen in Telugu / Hindi
          </p>
        </div>
        <button
          type="button"
          onClick={speakTelugu}
          aria-label="Play family explainer in Telugu"
          className="w-10 h-10 rounded-xl bg-aqua/25 text-ink flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Volume2 size={18} />
        </button>
      </GlassCard>

      {/* Cashless hospitals */}
      <GlassCard className="space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
            Cashless hospitals in Warangal
          </p>
          <SampleBadge label="Sample list" />
        </div>
        {WARANGAL_HOSPITALS.map((h) => (
          <div
            key={h.name}
            className="flex items-center justify-between gap-2 py-1.5 border-b last:border-b-0 border-line"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <Building2 size={16} className="text-indigo-600 shrink-0" />
              <div className="min-w-0">
                <p className="text-[13px] font-bold text-ink truncate">{h.name}</p>
                <p className="text-[11px] text-muted truncate">{h.area}</p>
              </div>
            </div>
            <Chip variant="ben" sm>
              {h.distance}
            </Chip>
          </div>
        ))}
      </GlassCard>
    </PhoneShell>
  );
}
