"use client";

import React, { useState } from "react";
import { ShieldCheck, Trash2, Check } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { DEMO_ROHAN } from "@/lib/demo/seedData";

export default function ProfilePage() {
  const [consents, setConsents] = useState({
    policy_analysis: true,
    claim_documents: true,
    voice: true,
  });
  const [deleted, setDeleted] = useState(false);

  return (
    <PhoneShell theme="light" showTabBar>
      <ScreenHeader title="Profile & Privacy" subtitle="DPDP Act Controls" backHref="/" />

      <GlassCard className="mb-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[16px] font-extrabold text-ink">{DEMO_ROHAN.name}</h2>
            <p className="text-[12px] text-muted">{DEMO_ROHAN.city} · Demo Persona</p>
          </div>
          <Chip variant="soft" sm>
            Nominee: Priya
          </Chip>
        </div>
      </GlassCard>

      <GlassCard className="mb-3.5 space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck size={17} className="text-indigo-600" />
          <p className="text-[13.5px] font-extrabold text-ink">Per-purpose DPDP Consent</p>
        </div>

        {(
          [
            { key: "policy_analysis", label: "Analyse uploaded policy PDFs" },
            { key: "claim_documents", label: "OCR & check claim bills/letters" },
            { key: "voice", label: "Process voice queries (EN/HI/TE)" },
          ] as const
        ).map((item) => {
          const on = consents[item.key];
          return (
            <div key={item.key} className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-semibold text-ink-2">{item.label}</span>
              <button
                type="button"
                onClick={() => setConsents((c) => ({ ...c, [item.key]: !on }))}
                className={`w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer ${
                  on ? "bg-ok" : "bg-line"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    on ? "translate-x-4" : "translate-x-0"
                  }`}
                />
              </button>
            </div>
          );
        })}
      </GlassCard>

      <GlassCard className="space-y-2.5">
        <p className="text-[13.5px] font-extrabold text-ink">Delete my data</p>
        <p className="text-[12px] text-muted">
          Removes all uploaded PDFs, claim bills, and conversation logs from private storage.
        </p>
        <Button
          variant="sec"
          onClick={() => setDeleted(true)}
          className="text-danger border-danger/30"
        >
          {deleted ? <Check size={16} /> : <Trash2 size={16} />}
          {deleted ? "Demo data cleared" : "Delete my data"}
        </Button>
      </GlassCard>
    </PhoneShell>
  );
}
