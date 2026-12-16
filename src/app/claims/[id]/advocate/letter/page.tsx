"use client";

import React, { use, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Pencil,
  Copy,
  Mail,
  Check,
  Sparkles,
  Bell,
  Paperclip,
  X,
  Shield,
  Scale,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { DisclaimerNote } from "@/components/ui/Badges";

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
  const router = useRouter();
  const bodyRef = useRef<HTMLTextAreaElement | null>(null);
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [remindersOn, setRemindersOn] = useState(false);
  const [toneLabel] = useState(() => {
    if (typeof window === "undefined") return "Firm";
    const t = new URLSearchParams(window.location.search).get("tone");
    return t === "polite" ? "Polite" : t === "formal" ? "Formal" : "Firm";
  });
  const [langLabel] = useState(() => {
    if (typeof window === "undefined") return "English";
    const l = new URLSearchParams(window.location.search).get("lang");
    return l === "hi" ? "Hindi" : l === "te" ? "Telugu" : "English";
  });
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
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      bodyRef.current?.select();
    }
  };

  const handleFocusEdit = () => {
    setExpanded(true);
    setTimeout(() => bodyRef.current?.focus(), 50);
  };

  const mailtoHref = `mailto:grievance@insurer.example.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="space-y-2">
          <p className="text-center text-[11px] font-bold text-[#9A6208]">
            ✎ Opens your email app with this letter · You review &amp; press Send
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCopy}
              aria-label="Copy letter text"
              title="Copy subject and letter"
              className="h-14 px-3.5 rounded-[18px] bg-white border border-[#E1E5F2] shadow-[0_6px_16px_-10px_rgba(18,26,80,0.3)] flex flex-col items-center justify-center gap-0.5 text-ink hover:bg-paper transition-colors cursor-pointer shrink-0"
            >
              {copied ? <Check size={17} className="text-ok" /> : <Copy size={17} />}
              <span className="text-[10px] font-extrabold leading-none">
                {copied ? "Copied" : "Copy"}
              </span>
            </button>
            <a href={mailtoHref} className="flex-1 block">
              <Button variant="pri">
                <Mail size={17} /> Open in your email app
              </Button>
            </a>
          </div>
        </div>
      }
    >
      {/* Dark curved header matching 13_advocate_letter_draft */}
      <div
        className="-mx-5 -mt-2 px-5 pt-4 pb-10 rounded-b-[36px] text-white"
        style={{
          background:
            "radial-gradient(80% 80% at 85% 0%, rgba(91,104,255,.75), transparent 60%), radial-gradient(60% 60% at 0% 40%, rgba(67,227,208,.28), transparent 65%), linear-gradient(170deg, #0A0F2C, #121A4A 70%, #18225E)",
        }}
      >
        <header className="flex items-center justify-between gap-3 pb-3">
          <button
            type="button"
            onClick={() => router.push(`/claims/${id}/advocate`)}
            aria-label="Go back"
            className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>
          <div className="text-center min-w-0 flex-1">
            <h1 className="text-[17px] font-extrabold tracking-[-0.02em] text-white truncate">
              Letter draft
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              To the insurer&apos;s Grievance Officer
            </p>
          </div>
          <button
            type="button"
            onClick={handleFocusEdit}
            aria-label="Edit letter text"
            title="Tap to edit letter"
            className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <Pencil size={17} />
          </button>
        </header>

        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-white">
              Tone: {toneLabel}
            </span>
            <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-white">
              {langLabel}
            </span>
          </div>
          <Chip variant="ben" dark sm icon={<Sparkles size={11} />}>
            Insuro AI
          </Chip>
        </div>
      </div>

      <div className="-mt-6 space-y-3 mb-4">
        {/* Editable letter card */}
        <GlassCard className="space-y-2.5">
          <div className="space-y-1 pb-2 border-b border-line">
            <p className="text-[12px] text-ink-2">
              <strong className="text-ink">To:</strong> Grievance Officer, Sample General Insurance
            </p>
            <div className="flex items-center gap-1.5">
              <strong className="text-[12px] text-ink shrink-0">Subject:</strong>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="flex-1 text-[12px] font-semibold text-ink-2 bg-transparent focus:outline-none focus:text-ink"
              />
            </div>
          </div>

          <textarea
            ref={bodyRef}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={expanded ? 14 : 7}
            aria-label="Appeal letter body"
            className="w-full text-[12.5px] leading-relaxed text-ink bg-transparent focus:outline-none resize-none"
          />

          <div className="flex items-center justify-between pt-2 border-t border-line">
            <Chip variant="fine" sm icon={<Paperclip size={11} />}>
              4 attachments
            </Chip>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="text-[11.5px] font-extrabold text-indigo-600 cursor-pointer hover:underline"
            >
              {expanded ? "Collapse ↑" : "Expand ↓"}
            </button>
          </div>
        </GlassCard>

        {/* Escalation timeline */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[15px] font-extrabold text-ink">If they still say no</h2>
              <p className="text-[10.5px] text-muted">Free next steps if the insurer delays</p>
            </div>
            <button
              type="button"
              onClick={() => setRemindersOn((v) => !v)}
              className="cursor-pointer shrink-0"
            >
              <Chip variant={remindersOn ? "ben" : "amb"} sm icon={<Bell size={11} />}>
                {remindersOn ? "Reminders on" : "Set reminders"}
              </Chip>
            </button>
          </div>
          {remindersOn ? (
            <p className="text-[11px] font-semibold text-[#0B7A55]">
              15-day &amp; 30-day follow-up reminders enabled (Simulated).
            </p>
          ) : null}
          <div className="grid grid-cols-4 gap-1.5 text-center relative">
            <div className="flex flex-col items-center gap-1">
              <div className="w-9 h-9 rounded-full bg-danger text-white flex items-center justify-center shadow-sm">
                <X size={16} strokeWidth={2.5} />
              </div>
              <p className="text-[11px] font-extrabold text-ink leading-tight">Insurer</p>
              <p className="text-[9.5px] text-muted leading-tight">Rejected</p>
              <p className="text-[10px] font-semibold text-muted">Day 0</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-9 h-9 rounded-full bg-indigo text-white flex items-center justify-center ring-4 ring-indigo/20">
                <Mail size={15} />
              </div>
              <p className="text-[11px] font-extrabold text-ink leading-tight">
                Grievance officer
              </p>
              <p className="text-[9.5px] text-muted leading-tight">Insurer review</p>
              <p className="text-[10px] font-bold text-indigo-600">Now</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-9 h-9 rounded-full bg-paper border border-line text-indigo-600 flex items-center justify-center">
                <Shield size={15} />
              </div>
              <p className="text-[11px] font-extrabold text-ink leading-tight">
                Bima Bharosa
              </p>
              <p className="text-[9.5px] text-muted leading-tight">IRDAI portal</p>
              <p className="text-[10px] font-semibold text-muted">+15 days</p>
            </div>
            <div className="flex flex-col items-center gap-1">
              <div className="w-9 h-9 rounded-full bg-paper border border-line text-indigo-600 flex items-center justify-center">
                <Scale size={15} />
              </div>
              <p className="text-[11px] font-extrabold text-ink leading-tight">
                Ombudsman
              </p>
              <p className="text-[9.5px] text-muted leading-tight">Govt referee</p>
              <p className="text-[10px] font-semibold text-muted">+30 days</p>
            </div>
          </div>
        </GlassCard>

        {/* Attachments */}
        <GlassCard className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-extrabold text-ink">Attachments</h2>
            <Chip variant="fine" sm>
              4 files
            </Chip>
          </div>
          <p className="text-[11px] text-muted">
            Attach these 4 files in your email app before pressing Send:
          </p>
          <div className="flex flex-wrap gap-1.5">
            {["Policy PDF", "Rejection letter", "Pre-auth · 8 Dec", "Discharge summary"].map(
              (f) => (
                <Chip key={f} variant="soft" sm icon={<Paperclip size={11} />}>
                  {f}
                </Chip>
              )
            )}
          </div>
        </GlassCard>

        <DisclaimerNote text="You review and send this letter yourself. Not legal advice." />
      </div>
    </PhoneShell>
  );
}
