"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { Upload, ShieldCheck } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Segmented } from "@/components/ui/Segmented";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { DisclaimerNote } from "@/components/ui/Badges";
import { DEMO_ADVOCATE_REBUTTALS } from "@/lib/demo/seedData";

export default function ClaimAdvocatePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [tone, setTone] = useState<"polite" | "firm" | "formal">("firm");
  const [lang, setLang] = useState<"en" | "hi" | "te">("en");

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link href={`/claims/${id}/advocate/letter?tone=${tone}&lang=${lang}`} className="block">
          <Button variant="pri">Draft appeal letter</Button>
        </Link>
      }
    >
      <ScreenHeader
        title="Claim Advocate"
        subtitle="Insuro argues for you"
        backHref={`/claims/${id}/documents`}
      />

      {/* Upload rejection letter */}
      <GlassCard className="mb-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[13px] font-extrabold text-ink truncate">
            Rejection_Letter_CLM2048.pdf
          </p>
          <p className="text-[11.5px] text-muted truncate">
            {DEMO_ADVOCATE_REBUTTALS.letter_summary}
          </p>
        </div>
        <button
          type="button"
          className="px-3 py-2 rounded-xl bg-[#EEF0FF] text-indigo-600 text-[11.5px] font-bold shrink-0 inline-flex items-center gap-1 cursor-pointer"
        >
          <Upload size={13} /> New
        </button>
      </GlassCard>

      {/* Tone & language */}
      <Segmented
        className="mb-2.5"
        value={tone}
        onChange={setTone}
        options={[
          { value: "polite", label: "Polite" },
          { value: "firm", label: "Firm" },
          { value: "formal", label: "Formal" },
        ]}
      />
      <Segmented
        className="mb-3.5"
        value={lang}
        onChange={setLang}
        options={[
          { value: "en", label: "English" },
          { value: "hi", label: "हिन्दी" },
          { value: "te", label: "తెలుగు" },
        ]}
      />

      {/* Rebuttals (R4: rebuttal text MUST be visible, never hidden behind chevron!) */}
      <div className="space-y-3 mb-4">
        {DEMO_ADVOCATE_REBUTTALS.reasons.map((r) => (
          <GlassCard key={r.n} className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <Chip variant="red" sm>
                Insurer reason #{r.n}
              </Chip>
              <Chip variant="ben" sm icon={<ShieldCheck size={11} />}>
                {r.strength.toUpperCase()} REBUTTAL
              </Chip>
            </div>

            <p className="text-[12.5px] font-bold text-ink-2 italic">
              &ldquo;{r.insurer_says}&rdquo;
            </p>

            {/* R4: Rebuttal text visibly displayed */}
            <div className="rounded-2xl bg-[#EEF0FF]/70 border border-[#D9DEFF] p-3 space-y-2">
              <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-indigo-600">
                Insuro replies
              </p>
              <p className="text-[13px] font-semibold text-ink leading-relaxed">
                {r.rebuttal}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {r.policy_citations.map((c, idx) => (
                  <Chip key={idx} variant="soft" sm>
                    Cl. {c.clause_no}, p.{c.page}
                  </Chip>
                ))}
                {r.regulation_citations.map((reg, idx) => (
                  <Chip key={idx} variant="fine" sm>
                    {reg.title}
                  </Chip>
                ))}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      <DisclaimerNote text="Insuro drafts arguments for your review. Not legal advice." />
    </PhoneShell>
  );
}
