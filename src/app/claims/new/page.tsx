"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mic, Send, Check, AlertTriangle, FileCheck2, PhoneCall, Loader2 } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { HeroCard, GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { DisclaimerNote, SampleBadge } from "@/components/ui/Badges";
import { DEMO_CLAIM_2048 } from "@/lib/demo/seedData";
import { formatINR } from "@/lib/format";

interface AssessmentState {
  policy_name: string;
  covered: "yes" | "no" | "partly" | "unknown";
  covered_reason: string;
  payout_estimate: number | null;
  user_may_pay: number | null;
  included: string[];
  not_included: string[];
  watchouts: { text: string; citation?: { clause_no?: string | null; page?: number | null } | null }[];
  best_way: { route: string; steps: string[] };
  needs_human: boolean;
  is_sample?: boolean;
}

export default function ClaimHelperNewPage() {
  const [input, setInput] = useState(DEMO_CLAIM_2048.description);
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [assessment, setAssessment] = useState<AssessmentState>({
    policy_name: DEMO_CLAIM_2048.policy_name,
    covered: DEMO_CLAIM_2048.covered,
    covered_reason: DEMO_CLAIM_2048.covered_reason,
    payout_estimate: DEMO_CLAIM_2048.estimated_payout,
    user_may_pay: DEMO_CLAIM_2048.user_may_pay,
    included: DEMO_CLAIM_2048.included,
    not_included: DEMO_CLAIM_2048.not_included,
    watchouts: DEMO_CLAIM_2048.watchouts.map((w) => ({
      text: w.text,
      citation: { clause_no: w.clause_no, page: w.page },
    })),
    best_way: DEMO_CLAIM_2048.best_way,
    needs_human: false,
    is_sample: true,
  });

  const handleVoice = () => {
    const SpeechRecognition =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setError("Voice input not supported in this browser; please type below.");
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec = new (SpeechRecognition as any)();
    rec.lang = "hi-IN";
    setListening(true);
    setError(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (e: any) => {
      const t = e.results?.[0]?.[0]?.transcript ?? "";
      setInput(t);
      setListening(false);
      if (t) void handleAssess(t);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const handleAssess = async (overrideText?: string) => {
    const q = (overrideText ?? input).trim();
    if (!q) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/claims/assess", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description: q, policyId: "family-floater-care" }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not assess claim.");
      } else if (data.assessment) {
        setAssessment({
          policy_name: data.policy_name || "Family Floater Care",
          covered: data.assessment.covered,
          covered_reason: data.assessment.covered_reason,
          payout_estimate: data.assessment.payout_estimate,
          user_may_pay: data.assessment.user_may_pay,
          included: data.assessment.included || [],
          not_included: data.assessment.not_included || [],
          watchouts: data.assessment.watchouts || [],
          best_way: data.assessment.best_way || { route: "cashless", steps: [] },
          needs_human: Boolean(data.assessment.needs_human),
          is_sample: false,
        });
      }
    } catch {
      setError("Network error while reaching Claim Helper AI.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link href={`/claims/${DEMO_CLAIM_2048.id}/documents`} className="block">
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
        right={assessment.is_sample ? <SampleBadge /> : <Chip variant="ben" sm>Live AI</Chip>}
      />

      {/* Input box */}
      <GlassCard className="mb-3.5">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleVoice}
            aria-label="Speak claim issue"
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 cursor-pointer ${
              listening ? "bg-aqua text-[#04141A] animate-pulse" : "bg-indigo text-white"
            }`}
          >
            <Mic size={17} />
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void handleAssess();
            }}
            placeholder="Describe what happened..."
            className="flex-1 text-[13.5px] font-semibold text-ink bg-transparent focus:outline-none"
          />
          <button
            type="button"
            onClick={() => void handleAssess()}
            disabled={loading}
            aria-label="Analyse claim"
            className="w-9 h-9 rounded-xl bg-[#EEF0FF] text-indigo-600 flex items-center justify-center shrink-0 cursor-pointer"
          >
            {loading ? <Loader2 size={15} className="animate-spin" /> : <Send size={15} />}
          </button>
        </div>
      </GlassCard>

      {error ? (
        <div className="p-3 rounded-2xl bg-[#FFECEE] border border-[#FFD3D6] text-[12px] text-[#C2323A] mb-3">
          {error}
        </div>
      ) : null}

      {/* Hero Assessment */}
      <HeroCard className="mb-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <Chip
            variant={
              assessment.covered === "yes"
                ? "ben"
                : assessment.covered === "no"
                  ? "red"
                  : "amb"
            }
            dark
            sm
          >
            {assessment.covered === "yes"
              ? "Covered"
              : assessment.covered === "no"
                ? "Not covered"
                : assessment.covered === "unknown"
                  ? "Needs review"
                  : "Partly covered"}
          </Chip>
          <span className="text-[11.5px] font-bold text-white/70">
            {assessment.policy_name}
          </span>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] text-white/65 uppercase font-bold tracking-wider">
              Estimated payout
            </p>
            <p className="num text-[30px] font-extrabold text-aqua-light leading-none mt-1">
              {formatINR(assessment.payout_estimate)}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[11px] text-white/65">You may pay</p>
            <p className="num text-[15px] font-extrabold text-[#FFCB73]">
              ~{formatINR(assessment.user_may_pay)}
            </p>
          </div>
        </div>
        <p className="text-[12.5px] text-white/85 leading-snug">
          {assessment.covered_reason}
        </p>
      </HeroCard>

      {assessment.needs_human ? (
        <GlassCard className="mb-3 flex items-center justify-between gap-3 bg-[#FFF3DC]/70">
          <div>
            <p className="text-[13px] font-extrabold text-ink">Unsure about this edge case</p>
            <p className="text-[11.5px] text-ink-2">Hand off with full policy context</p>
          </div>
          <Chip variant="amb" icon={<PhoneCall size={12} />}>
            Talk to human
          </Chip>
        </GlassCard>
      ) : null}

      {/* Included & Watchouts */}
      {assessment.included.length > 0 ? (
        <GlassCard className="mb-3 space-y-2">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-ok">
            What&apos;s included
          </p>
          {assessment.included.map((item) => (
            <div key={item} className="flex items-start gap-2 text-[12.5px] text-ink">
              <Check size={15} className="text-ok shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </GlassCard>
      ) : null}

      {assessment.watchouts.length > 0 ? (
        <GlassCard className="mb-3 space-y-2">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-warn">
            Watch-outs
          </p>
          {assessment.watchouts.map((w, i) => (
            <div key={i} className="flex items-start gap-2 text-[12.5px] text-ink-2">
              <AlertTriangle size={14} className="text-warn shrink-0 mt-0.5" />
              <span>
                {w.text}{" "}
                {w.citation?.clause_no ? (
                  <strong className="text-ink">
                    (Cl. {w.citation.clause_no}
                    {w.citation.page ? `, p.${w.citation.page}` : ""})
                  </strong>
                ) : null}
              </span>
            </div>
          ))}
        </GlassCard>
      ) : null}

      {/* Best way to proceed */}
      <GlassCard className="mb-4 space-y-2">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-indigo-600">
            Best way to proceed
          </p>
          <Chip variant="soft" sm>
            {assessment.best_way.route}
          </Chip>
        </div>
        <ol className="space-y-1.5 text-[12.5px] text-ink-2 list-decimal list-inside">
          {assessment.best_way.steps.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ol>
      </GlassCard>

      <DisclaimerNote />
    </PhoneShell>
  );
}
