"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Sparkles,
  AlertTriangle,
  ArrowRight,
  Volume2,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard, HeroCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { SampleBadge, DisclaimerNote } from "@/components/ui/Badges";
import { findPolicySync } from "@/lib/demo/policyLookup";

export default function ClauseDetailPage({
  params,
}: {
  params: Promise<{ id: string; clauseId: string }>;
}) {
  const { id, clauseId } = use(params);
  const router = useRouter();
  const policy = findPolicySync(id);
  const currentIdx = Math.max(
    0,
    policy.clauses.findIndex((c) => c.id === clauseId)
  );
  const clause = policy.clauses[currentIdx] ?? policy.clauses[0];
  const sameTypeClauses = policy.clauses.filter((c) => c.type === clause?.type);
  const typeIdx = Math.max(
    0,
    sameTypeClauses.findIndex((c) => c.id === clause?.id)
  );
  const nextClause =
    sameTypeClauses[(typeIdx + 1) % Math.max(1, sameTypeClauses.length)] ?? clause;
  const otherClauses = sameTypeClauses.filter((c) => c.id !== clause?.id).slice(0, 2);

  const [lang, setLang] = useState<"en" | "hi" | "te">("en");

  const explanation =
    lang === "hi"
      ? clause?.explain_hi
      : lang === "te"
        ? clause?.explain_te
        : clause?.explain_en;

  const speakExplanation = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window) || !explanation) {
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(explanation);
    u.lang = lang === "hi" ? "hi-IN" : lang === "te" ? "te-IN" : "en-IN";
    window.speechSynthesis.speak(u);
  };

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="flex items-center gap-2.5">
          <Link
            href={`/compare?ids=${policy.id},optima-secure-5l,arogya-plus-5l`}
            className="flex-1 block"
          >
            <Button variant="pri">
              Compare policies without this cap <ArrowRight size={17} />
            </Button>
          </Link>
          <button
            type="button"
            onClick={speakExplanation}
            aria-label="Listen to explanation"
            className="w-14 h-14 rounded-[18px] bg-white border border-[#E1E5F2] shadow-[0_6px_16px_-10px_rgba(18,26,80,0.3)] flex items-center justify-center text-indigo-600 hover:bg-indigo-soft transition-colors cursor-pointer shrink-0"
          >
            <Volume2 size={20} />
          </button>
        </div>
      }
    >
      {/* Dark curved header matching 05_xray_clause_detail */}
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
            onClick={() => router.push(`/policy/${policy.id}`)}
            aria-label="Go back"
            className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>
          <div className="text-center min-w-0 flex-1">
            <h1 className="text-[17px] font-extrabold tracking-[-0.02em] text-white truncate">
              {clause?.type === "red_flag"
                ? `Red flag ${typeIdx + 1} of ${sameTypeClauses.length}`
                : clause?.type === "benefit"
                  ? `Benefit ${typeIdx + 1} of ${sameTypeClauses.length}`
                  : `Fine print ${typeIdx + 1} of ${sameTypeClauses.length}`}
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              {policy.display_name} · Cl. {clause?.clause_no ?? "—"}
            </p>
          </div>
          {nextClause && nextClause.id !== clause?.id ? (
            <Link
              href={`/policy/${policy.id}/clause/${nextClause.id}`}
              aria-label="Next clause"
              className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors shrink-0"
            >
              <ChevronRight size={20} strokeWidth={2.2} />
            </Link>
          ) : (
            <div className="w-10 h-10 shrink-0" />
          )}
        </header>

        {/* Chip + EN/HI/TE segmented control */}
        <div className="flex items-center justify-between gap-2 mt-1">
          <Chip
            variant={
              clause?.type === "red_flag"
                ? clause.severity === "medium"
                  ? "amb"
                  : "red"
                : clause?.type === "benefit"
                  ? "ben"
                  : "fine"
            }
            icon
          >
            {clause?.type === "red_flag"
              ? `Red flag · ${(clause.severity ?? "high").toUpperCase()}`
              : clause?.type === "benefit"
                ? "Benefit"
                : "Fine print"}
          </Chip>

          <div className="inline-flex items-center p-1 rounded-full bg-white/10 border border-white/15">
            {(
              [
                { id: "en", label: "EN" },
                { id: "hi", label: "हिन्दी", cls: "hi" },
                { id: "te", label: "తెలుగు", cls: "te" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-extrabold transition-all cursor-pointer ${
                  "cls" in opt ? opt.cls : ""
                } ${
                  lang === opt.id
                    ? "bg-white text-ink shadow-sm"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Consistent R3 spacing: 12px gaps (space-y-3), 16px card padding */}
      <div className="-mt-6 space-y-3 mb-4">
        {/* Clause title + exact verified quote */}
        <GlassCard className="space-y-3">
          <h2 className="text-[19px] font-extrabold text-ink leading-snug tracking-[-0.02em]">
            {clause?.title ?? "Clause Detail"}
          </h2>

          <div
            className={`rounded-2xl p-3.5 border ${
              clause?.type === "red_flag"
                ? "bg-[#FFF1F2]/85 border-[#FFD3D6]"
                : "bg-paper border-line"
            }`}
          >
            <p className="text-[13px] font-semibold text-ink leading-relaxed">
              &ldquo;{clause?.text}&rdquo;
            </p>
            <div className="flex items-center justify-between gap-2 mt-2.5 pt-2 border-t border-black/5">
              <span className="text-[11px] font-extrabold text-indigo-ink">
                Clause {clause?.clause_no} · p.{clause?.page}
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-ok">
                <Check size={13} strokeWidth={2.5} /> Exact quote
              </span>
            </div>
          </div>
        </GlassCard>

        {/* In plain words */}
        <GlassCard className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="eyebrow inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-indigo-600">
              <Sparkles size={12} /> In plain words
            </span>
            <button
              type="button"
              onClick={speakExplanation}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-indigo-soft text-indigo-ink text-[11px] font-bold cursor-pointer hover:bg-indigo/15"
            >
              <Volume2 size={12} /> Listen
            </button>
          </div>
          <p
            className={`text-[14.5px] font-bold text-ink leading-relaxed ${
              lang === "hi" ? "hi" : lang === "te" ? "te" : ""
            }`}
          >
            {explanation}
          </p>
        </GlassCard>

        {/* Why it matters (dark hero card) */}
        {clause?.why_it_matters ? (
          <HeroCard className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="eyebrow inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-aqua-light">
                <AlertTriangle size={12} /> Why it matters
              </span>
              <SampleBadge />
            </div>
            <p className="text-[13.5px] text-white/85 leading-relaxed">
              {clause.why_it_matters}
            </p>
          </HeroCard>
        ) : null}

        {/* Next clauses quick jump */}
        {otherClauses.length > 0 ? (
          <GlassCard className="py-3 px-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
            <span className="text-[11.5px] font-extrabold text-ink-2 shrink-0">
              Next:
            </span>
            {otherClauses.map((other) => (
              <Link
                key={other.id}
                href={`/policy/${policy.id}/clause/${other.id}`}
                className="shrink-0"
              >
                <Chip variant={other.type === "red_flag" ? "red" : "soft"} sm>
                  {other.title.slice(0, 22)}
                  {other.title.length > 22 ? "…" : ""} · p.{other.page}
                </Chip>
              </Link>
            ))}
          </GlassCard>
        ) : null}

        <DisclaimerNote />
      </div>
    </PhoneShell>
  );
}
