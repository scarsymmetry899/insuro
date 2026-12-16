"use client";

import React, { use, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Languages,
  Upload,
  ShieldCheck,
  Loader2,
  FileText,
  Pencil,
  Check,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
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
  const router = useRouter();
  const [tone, setTone] = useState<"polite" | "firm" | "formal">("firm");
  const [lang, setLang] = useState<"en" | "hi" | "te">("en");
  const [rebuttals, setRebuttals] = useState(DEMO_ADVOCATE_REBUTTALS);
  const [fileName, setFileName] = useState("Rejection_Letter_CLM2048.pdf");
  const [loading, setLoading] = useState(false);
  const [drafting, setDrafting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUploadLetter = async (file: File | undefined) => {
    if (!file) return;
    setLoading(true);
    setError(null);
    setFileName(file.name);
    try {
      const form = new FormData();
      form.append("file", file);
      form.append("policyId", "family-floater-care");
      const res = await fetch("/api/advocate/rebut", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not analyse rejection letter.");
      } else if (data.reasons) {
        setRebuttals(data);
      }
    } catch {
      setError("Network error while analysing rejection letter.");
    } finally {
      setLoading(false);
    }
  };

  const handleDraftLetter = async () => {
    setDrafting(true);
    setError(null);
    try {
      const res = await fetch("/api/advocate/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          claimNo: id.toUpperCase(),
          tone,
          language: lang,
          reasons: rebuttals.reasons,
        }),
      });
      if (res.ok) {
        const draft = await res.json();
        try {
          sessionStorage.setItem(`insuro_draft_${id}`, JSON.stringify(draft));
        } catch {
          // Ignore storage error
        }
      }
    } catch {
      // Fallback to template in letter page
    } finally {
      setDrafting(false);
      router.push(`/claims/${id}/advocate/letter?tone=${tone}&lang=${lang}`);
    }
  };

  const strongCount = rebuttals.reasons.filter((r) => r.strength === "strong").length;
  const mediumCount = rebuttals.reasons.filter((r) => r.strength !== "strong").length;
  const totalCitations = rebuttals.reasons.reduce(
    (acc, r) => acc + r.policy_citations.length + r.regulation_citations.length,
    0
  );

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="space-y-1.5">
          <Button variant="pri" onClick={handleDraftLetter} disabled={drafting}>
            {drafting ? "Drafting appeal letter..." : "Draft appeal letter"}{" "}
            <Pencil size={16} />
          </Button>
          <p className="text-center text-[11px] font-semibold text-muted">
            Not legal advice · You review and send
          </p>
        </div>
      }
    >
      {/* Dark curved header matching 12_claim_advocate */}
      <div
        className="-mx-5 -mt-2 px-5 pt-4 pb-10 rounded-b-[36px] text-white"
        style={{
          background:
            "radial-gradient(80% 80% at 85% 0%, rgba(91,104,255,.75), transparent 60%), radial-gradient(60% 60% at 0% 40%, rgba(67,227,208,.28), transparent 65%), linear-gradient(170deg, #0A0F2C, #121A4A 70%, #18225E)",
        }}
      >
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => router.push(`/claims/${id}/documents`)}
            aria-label="Go back"
            className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>
          <div className="text-center min-w-0 flex-1">
            <h1 className="text-[17px] font-extrabold tracking-[-0.02em] text-white truncate">
              Claim Advocate
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              Fight a rejected claim · {id.toUpperCase()} · sample
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLang((l) => (l === "en" ? "hi" : l === "hi" ? "te" : "en"))}
            aria-label={`Switch letter language (current: ${lang.toUpperCase()})`}
            title="Switch letter language (English / Hindi / Telugu)"
            className="h-10 px-2.5 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center gap-1 text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <Languages size={16} />
            <span className="text-[11px] font-extrabold uppercase">{lang}</span>
          </button>
        </header>
      </div>

      <div className="-mt-6 space-y-3 mb-4">
        {/* Rejection letter card */}
        <GlassCard className="flex items-center justify-between gap-3">
          <div className="w-10 h-12 rounded-xl bg-paper border border-line flex items-center justify-center text-danger shrink-0">
            <FileText size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 flex-wrap">
              <p className="text-[13.5px] font-extrabold text-ink truncate">{fileName}</p>
              <Chip variant="red" sm>
                Rejected
              </Chip>
            </div>
            <p className="text-[11.5px] font-bold text-indigo-600 mt-0.5 truncate">
              {rebuttals.reasons.length} rejection reasons found
            </p>
            <p className="text-[10.5px] text-muted truncate">
              Upload your own letter (PDF/photo) to replace sample
            </p>
          </div>
          <label
            aria-label="Upload rejection letter"
            title="Upload your rejection letter (PDF or photo)"
            className="h-10 px-2.5 rounded-xl bg-[#EEF0FF] text-indigo-600 flex items-center justify-center gap-1 shrink-0 cursor-pointer hover:bg-indigo/15"
          >
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
            <span className="text-[11px] font-extrabold">{loading ? "..." : "Upload"}</span>
            <input
              type="file"
              accept="application/pdf,image/*"
              className="hidden"
              onChange={(e) => void handleUploadLetter(e.target.files?.[0])}
            />
          </label>
        </GlassCard>

        {error ? (
          <div className="p-3 rounded-2xl bg-[#FFECEE] border border-[#FFD3D6] text-[12px] text-[#C2323A]">
            {error}
          </div>
        ) : null}

        {/* 3-stat summary row */}
        <div className="grid grid-cols-3 gap-2.5">
          <GlassCard className="py-3 px-2 text-center">
            <p className="num text-[24px] font-extrabold text-[#0B7A55] leading-none">
              {strongCount}
            </p>
            <p className="text-[11px] font-bold text-[#0B7A55] mt-1">Strong replies</p>
          </GlassCard>
          <GlassCard className="py-3 px-2 text-center">
            <p className="num text-[24px] font-extrabold text-[#9A6208] leading-none">
              {mediumCount}
            </p>
            <p className="text-[11px] font-bold text-[#9A6208] mt-1">Fair replies</p>
          </GlassCard>
          <GlassCard className="py-3 px-2 text-center">
            <p className="num text-[24px] font-extrabold text-indigo-600 leading-none">
              {totalCitations}
            </p>
            <p className="text-[11px] font-bold text-ink-2 mt-1">Rules cited</p>
          </GlassCard>
        </div>

        {/* Point-by-point header + Tone pill */}
        <div className="flex items-start justify-between gap-2 pt-1">
          <div>
            <h2 className="text-[15.5px] font-extrabold text-ink">
              Point-by-point reply
            </h2>
            <p className="text-[11px] text-muted">
              How to answer each reason the insurer gave
            </p>
          </div>
          <div
            role="group"
            aria-label="Appeal letter tone"
            className="inline-flex items-center p-0.5 rounded-full bg-white/80 border border-line shrink-0"
          >
            {(["polite", "firm", "formal"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTone(t)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold capitalize transition-all cursor-pointer ${
                  tone === t ? "bg-indigo text-white shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Rebuttals (R4: rebuttal text MUST be visible, never hidden behind chevron!) */}
        <div className="space-y-3">
          {rebuttals.reasons.map((r) => (
            <GlassCard key={r.n} className="space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-6 h-6 rounded-lg bg-[#FFECEE] text-[#C2323A] text-[11.5px] font-extrabold flex items-center justify-center shrink-0">
                    {r.n}
                  </span>
                  <span className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#C2323A]">
                    Insurer says
                  </span>
                </div>
                <Chip
                  variant={r.strength === "strong" ? "ben" : "amb"}
                  sm
                  icon={<ShieldCheck size={11} />}
                >
                  {r.strength === "strong" ? "Strong" : "Medium"}
                </Chip>
              </div>

              <p className="text-[14px] font-extrabold text-ink leading-snug">
                &ldquo;{r.insurer_says}&rdquo;
              </p>

              {/* R4: Rebuttal text visibly displayed */}
              <div className="rounded-2xl bg-[#EEF0FF]/75 border-l-4 border-l-indigo border border-[#D9DEFF] p-3 space-y-2">
                <div className="flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-full bg-[#E2F7EF] text-[#0B7A55] flex items-center justify-center shrink-0">
                    <Check size={11} strokeWidth={3} />
                  </span>
                  <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-indigo-600">
                    Insuro replies
                  </p>
                </div>
                <p className="text-[13px] font-semibold text-ink leading-relaxed">
                  {r.rebuttal}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {r.policy_citations.map((c, idx) => (
                    <Chip key={idx} variant="soft" sm>
                      Clause {c.clause_no} · p.{c.page}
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
      </div>
    </PhoneShell>
  );
}
