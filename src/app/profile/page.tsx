"use client";

import React, { useState } from "react";
import { ShieldCheck, Trash2, Check, Users } from "lucide-react";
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
  const [consentSaved, setConsentSaved] = useState(false);
  const [deleted, setDeleted] = useState(false);

  const toggleConsent = (key: keyof typeof consents) => {
    setConsents((c) => ({ ...c, [key]: !c[key] }));
    setConsentSaved(true);
    setTimeout(() => setConsentSaved(false), 1800);
  };

  const handleDeleteData = () => {
    if (typeof window !== "undefined") {
      Object.keys(sessionStorage)
        .filter((k) => k.startsWith("insuro_"))
        .forEach((k) => sessionStorage.removeItem(k));
    }
    setDeleted(true);
  };

  return (
    <PhoneShell theme="light" showTabBar>
      <ScreenHeader title="Profile & Vault" subtitle="Family · Nominee · Data Privacy" backHref="/" />

      <GlassCard className="mb-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[16px] font-extrabold text-ink">{DEMO_ROHAN.name}</h2>
            <p className="text-[12px] text-muted">{DEMO_ROHAN.city} · Sample Persona</p>
          </div>
          <Chip variant="soft" sm>
            Nominee: Priya
          </Chip>
        </div>

        <div className="pt-2 border-t border-line space-y-1.5">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted flex items-center gap-1">
            <Users size={12} /> Insured Family
          </p>
          <div className="grid grid-cols-2 gap-1.5">
            {DEMO_ROHAN.family.map((m) => (
              <div
                key={m.id}
                className="rounded-xl bg-paper px-2.5 py-1.5 text-[12px] flex items-center justify-between"
              >
                <span className="font-bold text-ink truncate">{m.name}</span>
                <span className="text-[11px] text-muted shrink-0">{m.age}y</span>
              </div>
            ))}
          </div>
        </div>
      </GlassCard>

      <GlassCard className="mb-3.5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ShieldCheck size={17} className="text-indigo-600 shrink-0" />
            <p className="text-[13.5px] font-extrabold text-ink">Data Privacy Controls (DPDP)</p>
          </div>
          {consentSaved ? (
            <span className="text-[11px] font-bold text-[#0B7A55]">Saved</span>
          ) : null}
        </div>
        <p className="text-[11.5px] text-muted leading-snug">
          Choose what Insuro AI can read. Under India&apos;s DPDP privacy law, you control each permission.
        </p>

        {(
          [
            { key: "policy_analysis", label: "Read & explain uploaded policy PDFs" },
            { key: "claim_documents", label: "Scan & check claim bills and letters" },
            { key: "voice", label: "Listen to voice questions (EN / HI / TE)" },
          ] as const
        ).map((item) => {
          const on = consents[item.key];
          return (
            <div key={item.key} className="flex items-center justify-between gap-2">
              <span className="text-[12.5px] font-semibold text-ink-2">{item.label}</span>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                aria-label={item.label}
                onClick={() => toggleConsent(item.key)}
                className={`w-10 h-6 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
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
          Removes all uploaded PDFs, claim bills, and conversation logs from this device and private storage.
        </p>
        <Button
          variant="sec"
          onClick={handleDeleteData}
          disabled={deleted}
          className="text-danger border-danger/30"
        >
          {deleted ? <Check size={16} /> : <Trash2 size={16} />}
          {deleted ? "All saved data cleared" : "Delete my data"}
        </Button>
        {deleted ? (
          <p className="text-[11px] font-semibold text-[#0B7A55]">
            Cleared from this device. Reload the page to restore sample demo data.
          </p>
        ) : null}
      </GlassCard>
    </PhoneShell>
  );
}
