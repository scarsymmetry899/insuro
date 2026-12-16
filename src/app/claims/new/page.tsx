"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Mic,
  Send,
  Check,
  X,
  AlertTriangle,
  PhoneCall,
  Loader2,
  Sparkles,
  Scale,
  ArrowRight,
  Shield,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { HeroCard, GlassCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { DisclaimerNote, SampleBadge } from "@/components/ui/Badges";
import { DEMO_CLAIM_2048 } from "@/lib/demo/seedData";
import { loadUserSession } from "@/lib/user/session";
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
  const router = useRouter();
  const [session] = useState(() => loadUserSession());
  const isUserMode = session.mode === "user";
  const [input, setInput] = useState(() =>
    isUserMode ? "" : DEMO_CLAIM_2048.description
  );
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [humanRequested, setHumanRequested] = useState(false);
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

  const payout = assessment.payout_estimate ?? 0;
  const userPay = assessment.user_may_pay ?? 0;
  const totalBill = payout + userPay;
  const payoutPct = totalBill > 0 ? Math.round((payout / totalBill) * 100) : 58;

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="flex items-center gap-2.5">
          <Link href={`/claims/${DEMO_CLAIM_2048.id}/documents`} className="flex-1 block">
            <Button variant="pri">
              Check docs &amp; start claim <ArrowRight size={17} />
            </Button>
          </Link>
          <Link
            href={`/claims/${DEMO_CLAIM_2048.id}/advocate`}
            aria-label="Claim rejected? Get appeal help"
            title="Claim rejected? Fight it with Claim Advocate"
            className="h-14 px-3.5 rounded-[18px] bg-white border border-[#E1E5F2] shadow-[0_6px_16px_-10px_rgba(18,26,80,0.3)] flex flex-col items-center justify-center gap-0.5 text-indigo-600 hover:bg-indigo-soft transition-colors shrink-0"
          >
            <Scale size={18} />
            <span className="text-[10px] font-extrabold leading-none">Rejected?</span>
          </Link>
        </div>
      }
    >
      {/* Dark curved header matching 10_claim_helper */}
      <div
        className="-mx-5 -mt-2 px-5 pt-4 pb-8 rounded-b-[36px] text-white"
        style={{
          background:
            "radial-gradient(80% 80% at 85% 0%, rgba(91,104,255,.75), transparent 60%), radial-gradient(60% 60% at 0% 40%, rgba(67,227,208,.28), transparent 65%), linear-gradient(170deg, #0A0F2C, #121A4A 70%, #18225E)",
        }}
      >
        <header className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => router.push("/")}
            aria-label="Go back"
            className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>
          <div className="text-center min-w-0 flex-1">
            <h1 className="text-[17px] font-extrabold tracking-[-0.02em] text-white truncate">
              Claim Helper
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              {listening ? "Listening... speak now" : "Ask if your policy covers it"}
            </p>
          </div>
          <button
            type="button"
            onClick={handleVoice}
            aria-label="Speak claim issue"
            className={`w-10 h-10 rounded-[14px] border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              listening
                ? "bg-aqua text-[#04141A] border-aqua animate-pulse"
                : "bg-white/10 border-white/15 text-aqua-light hover:bg-white/15"
            }`}
          >
            <Mic size={18} />
          </button>
        </header>
      </div>

      {/* Overlapping user prompt pill + policy context */}
      <div className="-mt-5 space-y-3 mb-4">
        <div className="flex items-center gap-2">
          <div className="flex-1 flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5664FF] to-[#3B49E6] px-4 py-2.5 shadow-[0_12px_24px_-10px_rgba(59,73,230,0.65)]">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") void handleAssess();
              }}
              placeholder="Describe what happened (e.g. Father's cataract surgery)..."
              className="flex-1 text-[13px] font-bold text-white placeholder:text-white/70 bg-transparent focus:outline-none min-w-0"
            />
            <button
              type="button"
              onClick={() => void handleAssess()}
              disabled={loading}
              aria-label="Analyse claim"
              className="w-7 h-7 rounded-full bg-white/20 text-white flex items-center justify-center shrink-0 cursor-pointer hover:bg-white/30"
            >
              {loading ? <Loader2 size={14} className="animate-spin" /> : <Send size={13} />}
            </button>
          </div>
          <div className="w-8 h-8 rounded-full bg-[#F59E0B] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 shadow-sm">
            RS
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/80 border border-line text-[11px] font-bold text-indigo-ink">
            <Shield size={12} /> {assessment.policy_name} · Father, 63
          </span>
          {assessment.is_sample ? <SampleBadge /> : <Chip variant="ben" sm>Live AI</Chip>}
        </div>

        {error ? (
          <div className="p-3 rounded-2xl bg-[#FFECEE] border border-[#FFD3D6] text-[12px] text-[#C2323A]">
            {error}
          </div>
        ) : null}

        {/* Main AI Verdict Card */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-[10px] bg-gradient-to-br from-[#6B78FF] to-[#3B49E6] text-white flex items-center justify-center">
                <Sparkles size={14} />
              </div>
              <span className="text-[13px] font-extrabold text-ink">Insuro AI</span>
            </div>
            <Chip
              variant={
                assessment.covered === "yes"
                  ? "ben"
                  : assessment.covered === "no"
                    ? "red"
                    : "amb"
              }
              sm
              icon
            >
              {assessment.covered === "yes"
                ? "Covered"
                : assessment.covered === "no"
                  ? "Not covered"
                  : assessment.covered === "unknown"
                    ? "Needs review"
                    : "Partly covered"}
            </Chip>
          </div>

          <div className="flex items-center gap-4">
            <ScoreRing score={payoutPct} label="OF BILL" size={92} strokeWidth={8} />
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12px] font-semibold text-muted">Insurer may pay</span>
                <span className="num text-[22px] font-extrabold text-ink leading-none">
                  {formatINR(assessment.payout_estimate)}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-[12px] font-semibold text-muted">You may pay</span>
                <span className="num text-[17px] font-extrabold text-[#C2323A] leading-none">
                  {formatINR(assessment.user_may_pay)}
                </span>
              </div>
              <div className="h-2 rounded-full bg-[#FFD3D6] overflow-hidden flex">
                <div
                  className="bg-gradient-to-r from-[#5B68FF] to-[#3B49E6] rounded-full"
                  style={{ width: `${payoutPct}%` }}
                />
              </div>
              <p className="text-[11px] font-semibold text-muted leading-snug">
                {assessment.covered_reason}
              </p>
            </div>
          </div>
        </GlassCard>

        {assessment.needs_human ? (
          <GlassCard className="space-y-2 bg-[#FFF3DC]/70">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-extrabold text-ink">Unsure about this edge case</p>
                <p className="text-[11.5px] text-ink-2">Hand off with your full policy summary</p>
              </div>
              <button
                type="button"
                onClick={() => setHumanRequested(true)}
                className="cursor-pointer shrink-0"
              >
                <Chip variant={humanRequested ? "ben" : "amb"} icon={<PhoneCall size={12} />}>
                  {humanRequested ? "Callback queued" : "Talk to human"}
                </Chip>
              </button>
            </div>
            {humanRequested ? (
              <p className="text-[11px] font-semibold text-[#0B7A55]">
                Advisor callback requested (Simulated). Your policy details and question are attached.
              </p>
            ) : null}
          </GlassCard>
        ) : null}

        {/* Included & Not included 2-column grid */}
        {assessment.included.length > 0 || assessment.not_included.length > 0 ? (
          <div className="grid grid-cols-2 gap-2.5">
            <GlassCard className="p-3.5 space-y-2">
              <Chip variant="ben" sm icon>
                Included
              </Chip>
              <div className="space-y-1.5">
                {assessment.included.slice(0, 3).map((item) => (
                  <div key={item} className="flex items-start gap-1.5 text-[11.5px] font-bold text-ink">
                    <span className="w-4 h-4 rounded-full bg-[#E2F7EF] text-[#0B7A55] flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={10} strokeWidth={3} />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </GlassCard>

            <GlassCard className="p-3.5 space-y-2">
              <Chip variant="red" sm>
                ✕ Not included
              </Chip>
              <div className="space-y-1.5">
                {assessment.not_included.slice(0, 3).map((item) => (
                  <div key={item} className="flex items-start gap-1.5 text-[11.5px] font-bold text-ink-2">
                    <span className="w-4 h-4 rounded-full bg-[#FFECEE] text-[#C2323A] flex items-center justify-center shrink-0 mt-0.5">
                      <X size={10} strokeWidth={3} />
                    </span>
                    <span className="leading-snug">{item}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>
        ) : null}

        {/* Watch-outs pills */}
        {assessment.watchouts.length > 0 ? (
          <GlassCard className="p-3.5 flex flex-wrap items-center gap-1.5">
            <Chip variant="red" sm icon>
              Watch out for
            </Chip>
            {assessment.watchouts.map((w, i) => (
              <Chip
                key={i}
                variant="amb"
                sm
                icon={<AlertTriangle size={11} className="shrink-0" />}
                className="!whitespace-normal text-left leading-snug"
              >
                {w.text}
                {w.citation?.clause_no ? ` · Clause ${w.citation.clause_no}` : ""}
              </Chip>
            ))}
          </GlassCard>
        ) : null}

        {/* Best way to proceed (dark HeroCard) */}
        <HeroCard className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-aqua-light">
              Best way to proceed
            </p>
            <Chip variant="ben" dark sm>
              {assessment.best_way.route}
            </Chip>
          </div>
          <ol className="space-y-1.5 text-[12px] text-white/90">
            {assessment.best_way.steps.map((s, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-white/15 text-aqua-light text-[10.5px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <span className="leading-snug">{s}</span>
              </li>
            ))}
          </ol>
        </HeroCard>

        <DisclaimerNote />
      </div>
    </PhoneShell>
  );
}
