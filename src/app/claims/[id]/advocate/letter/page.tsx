"use client";

import React, { use, useState } from "react";
import { Copy, Mail, Check } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { DisclaimerNote, SimulatedBadge } from "@/components/ui/Badges";

function getSavedDraft(id: string): { subject?: string; body?: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const saved = sessionStorage.getItem(`insuro_draft_${id}`);
    return saved ? (JSON.parse(saved) as { subject?: string; body?: string }) : null;
  } catch {
    return null;
  }
}

export default function AdvocateLetterDraftPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState(
    () =>
      getSavedDraft(id)?.subject ||
      `Appeal against rejection of Claim ${id.toUpperCase()} (Cataract Day Care Surgery)`
  );
  const [body, setBody] = useState(
    () =>
      getSavedDraft(id)?.body ||
      `To,\nThe Grievance Redressal Officer,\nSample Health General Insurance Co. Ltd.\n\nSubject: Appeal against rejection of Claim ${id.toUpperCase()} (Cataract Day Care Surgery)\n\nDear Sir/Madam,\n\nI am writing to formally request a reconsideration of the rejection of Claim ${id.toUpperCase()} for my father, Ramesh (age 63), under Family Floater Care (₹5L).\n\n1. Day Care Eligibility (Cl. 2.4, p.6): Cataract is explicitly listed among 540+ covered Day Care procedures that do not require 24-hour hospitalisation.\n\n2. Continuous Renewal Past Waiting Period (Cl. 4.1, p.11): The policy has been continuously active for 38 months since Oct 2023, well beyond the 24-month specific illness waiting period.\n\nPlease review the attached discharge summary and renewal certificates and process the admissible amount of ₹32,000 within 15 days under IRDAI Protection of Policyholders' Interests Regulations, 2024.\n\nSincerely,\nRohan`
  );

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`${subject}\n\n${body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mailtoHref = `mailto:grievance@insurer.example.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="flex gap-2.5">
          <Button variant="sec" fullWidth={false} className="flex-1" onClick={handleCopy}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? "Copied" : "Copy"}
          </Button>
          <a href={mailtoHref} className="flex-[1.6] block">
            <Button variant="pri">
              <Mail size={16} /> Open in mail app
            </Button>
          </a>
        </div>
      }
    >
      <ScreenHeader
        title="Appeal Letter Draft"
        subtitle="You review, edit & send"
        backHref={`/claims/${id}/advocate`}
        right={<SimulatedBadge label="Draft only" />}
      />

      <GlassCard className="mb-3.5 space-y-2">
        <div className="flex items-center justify-between">
          <Chip variant="soft" sm>
            Editable draft
          </Chip>
          <span className="text-[11px] font-bold text-muted">Insuro never sends emails</span>
        </div>
        <input
          type="text"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full text-[12.5px] font-bold text-ink bg-paper/70 border border-line rounded-xl px-3 py-2 focus:outline-none focus:border-indigo"
        />
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={10}
          className="w-full text-[12.5px] leading-relaxed text-ink bg-paper/70 border border-line rounded-2xl p-3 focus:outline-none focus:border-indigo"
        />
      </GlassCard>

      {/* Escalation timeline */}
      <GlassCard className="mb-4 space-y-2.5">
        <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
          Escalation Timeline
        </p>
        {[
          { day: "Day 0", step: "Insurer / TPA Claim Desk", status: "Now" },
          { day: "Day 15", step: "Insurer Grievance Officer", status: "If no reply" },
          { day: "Day 30", step: "IRDAI Bima Bharosa Portal", status: "Escalate" },
          { day: "Day 45", step: "Insurance Ombudsman", status: "Free binding award" },
        ].map((item) => (
          <div key={item.day} className="flex items-center justify-between text-[12.5px]">
            <div className="flex items-center gap-2.5">
              <span className="num text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[#EEF0FF] text-indigo-600">
                {item.day}
              </span>
              <span className="font-bold text-ink">{item.step}</span>
            </div>
            <span className="text-[11px] font-semibold text-muted">{item.status}</span>
          </div>
        ))}
      </GlassCard>

      <DisclaimerNote text="You review and send this letter yourself. Not legal advice." />
    </PhoneShell>
  );
}
