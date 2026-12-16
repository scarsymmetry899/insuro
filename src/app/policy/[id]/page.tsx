"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Flag,
  Check,
  FileText,
  Sparkles,
  ShieldAlert,
  HelpCircle,
  Users,
  ArrowRight,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Segmented } from "@/components/ui/Segmented";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { DisclaimerNote } from "@/components/ui/Badges";
import type { DemoPolicy } from "@/lib/demo/seedData";
import { findPolicySync } from "@/lib/demo/policyLookup";
import { formatLakhs } from "@/lib/format";

export default function PolicyXrayPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [policy, setPolicy] = useState<DemoPolicy>(() => findPolicySync(id));
  const [tab, setTab] = useState<"red_flag" | "benefit" | "fine_print">("red_flag");
  const [showHowScore, setShowHowScore] = useState(false);

  useEffect(() => {
    fetch("/api/policies")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const found = (data?.policies as DemoPolicy[] | undefined)?.find((p) => p.id === id);
        if (found) setPolicy(found);
      })
      .catch(() => {});
  }, [id]);

  const clauses = policy.clauses.filter((c) => c.type === tab);
  const topClause = tab === "red_flag" ? clauses[0] : undefined;
  const listClauses = topClause ? clauses.slice(1) : clauses;

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="flex items-center gap-2.5">
          <Link href={`/policy/${policy.id}/value`} className="flex-1 block">
            <Button variant="pri">
              See real cover value <ArrowRight size={17} />
            </Button>
          </Link>
          <Link
            href={`/compare?ids=${policy.id},optima-secure-5l,arogya-plus-5l`}
            aria-label="Compare policies"
            className="w-14 h-14 rounded-[18px] bg-white border border-[#E1E5F2] shadow-[0_6px_16px_-10px_rgba(18,26,80,0.3)] flex items-center justify-center text-indigo-600 hover:bg-indigo-soft transition-colors shrink-0"
          >
            <Users size={20} />
          </Link>
        </div>
      }
    >
      {/* Curved dark navy header backdrop matching 04_xray_summary */}
      <div
        className="-mx-5 -mt-2 px-5 pt-4 pb-6 rounded-b-[36px] text-white relative"
        style={{
          background:
            "radial-gradient(80% 80% at 85% 0%, rgba(91,104,255,.75), transparent 60%), radial-gradient(60% 60% at 0% 40%, rgba(67,227,208,.28), transparent 65%), linear-gradient(170deg, #0A0F2C, #121A4A 70%, #18225E)",
        }}
      >
        <header className="flex items-center justify-between gap-3 pb-3.5">
          <button
            type="button"
            onClick={() => router.push("/library")}
            aria-label="Go back"
            className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>
          <div className="text-center min-w-0 flex-1">
            <h1 className="text-[17px] font-extrabold tracking-[-0.02em] text-white truncate">
              Policy X-ray
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              {policy.display_name} · {formatLakhs(policy.default_sum_insured)}
            </p>
          </div>
          <LogoMark size={34} />
        </header>

        {/* Glass dark verdict card */}
        <div className="glass-dark p-4 rounded-[26px]">
          <div className="flex items-center gap-4">
            <ScoreRing score={policy.insuro_score} size={96} strokeWidth={8} dark />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-aqua-light">
                  Insuro verdict
                </p>
                <button
                  type="button"
                  onClick={() => setShowHowScore((v) => !v)}
                  className="inline-flex items-center gap-1 text-[10.5px] font-bold text-white/70 hover:text-white cursor-pointer"
                >
                  <HelpCircle size={12} /> Score info
                </button>
              </div>
              <h2 className="text-[18px] font-extrabold text-white leading-tight mt-0.5">
                {policy.verdict}
              </h2>
              <div className="flex items-center gap-1.5 flex-wrap mt-2.5">
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold bg-[rgba(124,136,255,0.18)] text-[#C3CAFF] border border-[rgba(160,170,255,0.18)]">
                  <FileText size={11} /> {policy.page_count} pages
                </span>
                <span className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10.5px] font-bold bg-[rgba(124,136,255,0.18)] text-[#C3CAFF] border border-[rgba(160,170,255,0.18)]">
                  <Sparkles size={11} /> {policy.clause_count} clauses
                </span>
              </div>
            </div>
          </div>

          {showHowScore ? (
            <div className="mt-3 pt-3 border-t border-white/15 text-[11.5px] text-white/80 space-y-1">
              <p className="font-bold text-aqua-light">Insuro Score (0–100) weighs 4 factors:</p>
              <p>1. Coverage breadth (benefits &amp; restoration)</p>
              <p>2. Red-flag weight (room caps, co-pay, sub-limits)</p>
              <p>3. Value for money (real payout vs premium)</p>
              <p>4. Claim ease (intimation &amp; day-care clarity)</p>
            </div>
          ) : null}
        </div>
      </div>

      {/* 3-stat summary row */}
      <div className="grid grid-cols-3 gap-2.5 mt-3 mb-3">
        <button
          type="button"
          onClick={() => setTab("benefit")}
          className={`glass-light rounded-[18px] py-3 px-2 text-center border-t-[3px] border-t-[#16B37E] cursor-pointer transition-transform active:scale-[0.98] ${
            tab === "benefit" ? "ring-2 ring-[#16B37E]/35" : ""
          }`}
        >
          <p className="num text-[26px] font-extrabold text-[#0B7A55] leading-none">
            {policy.benefit_count}
          </p>
          <p className="text-[11.5px] font-extrabold text-[#0B7A55] mt-1">Benefits</p>
        </button>

        <button
          type="button"
          onClick={() => setTab("red_flag")}
          className={`glass-light rounded-[18px] py-3 px-2 text-center border-t-[3px] border-t-[#E5484D] cursor-pointer transition-transform active:scale-[0.98] ${
            tab === "red_flag" ? "ring-2 ring-[#E5484D]/35" : ""
          }`}
        >
          <p className="num text-[26px] font-extrabold text-[#C2323A] leading-none">
            {policy.red_flag_count}
          </p>
          <p className="text-[11.5px] font-extrabold text-[#C2323A] mt-1">Red flags</p>
        </button>

        <button
          type="button"
          onClick={() => setTab("fine_print")}
          className={`glass-light rounded-[18px] py-3 px-2 text-center border-t-[3px] border-t-[#B9BED3] cursor-pointer transition-transform active:scale-[0.98] ${
            tab === "fine_print" ? "ring-2 ring-indigo/30" : ""
          }`}
        >
          <p className="num text-[26px] font-extrabold text-[#5B6386] leading-none">
            {policy.fine_print_count}
          </p>
          <p className="text-[11.5px] font-extrabold text-[#5B6386] mt-1">Fine print</p>
        </button>
      </div>

      {/* Tabs */}
      <Segmented
        className="mb-3"
        value={tab}
        onChange={setTab}
        options={[
          { value: "red_flag", label: "Red flags", count: policy.red_flag_count },
          { value: "benefit", label: "Benefits", count: policy.benefit_count },
          { value: "fine_print", label: "Fine print", count: policy.fine_print_count },
        ]}
      />

      {/* Top red flag highlight card */}
      {topClause ? (
        <Link
          href={`/policy/${policy.id}/clause/${topClause.id}`}
          className="block mb-3"
        >
          <div className="rounded-[22px] p-4 bg-gradient-to-br from-[#FFF1F2] to-[#FFE6E8] border border-[#FFD3D6] transition-transform active:scale-[0.99]">
            <div className="flex items-center justify-between gap-2">
              <Chip variant="red" sm icon>
                Top red flag · {(topClause.severity ?? "high").toUpperCase()}
              </Chip>
              <span className="text-[11px] font-extrabold text-indigo-ink">
                Clause {topClause.clause_no} · p.{topClause.page}
              </span>
            </div>
            <div className="flex items-start justify-between gap-3 mt-2.5">
              <div className="min-w-0 flex-1">
                <h3 className="text-[15.5px] font-extrabold text-ink leading-snug">
                  {topClause.title}
                </h3>
                <p className="text-[12.5px] text-[#8A4A50] leading-snug mt-1 line-clamp-2">
                  {topClause.explain_en}
                </p>
              </div>
              <ChevronRight size={18} className="text-[#C2323A] shrink-0 mt-1" />
            </div>
          </div>
        </Link>
      ) : null}

      {/* Remaining clauses grouped card */}
      <div className="mb-4">
        {clauses.length === 0 ? (
          <GlassCard className="text-center py-6 space-y-2">
            <ShieldAlert size={22} className="mx-auto text-muted" />
            <p className="text-[13px] font-bold text-ink-2">
              Summary counts loaded from library manifest.
            </p>
            <Link
              href="/library/ingest"
              className="inline-block text-[12px] font-extrabold text-indigo-600 hover:underline"
            >
              Upload PDF to inspect every clause →
            </Link>
          </GlassCard>
        ) : listClauses.length > 0 ? (
          <GlassCard className="p-0 px-4 divide-y divide-[#ECEEF7]">
            {listClauses.map((clause) => (
              <Link
                key={clause.id}
                href={`/policy/${policy.id}/clause/${clause.id}`}
                className="flex items-center gap-3 py-3 group"
              >
                <div
                  className={`w-9 h-9 rounded-[11px] flex items-center justify-center shrink-0 ${
                    clause.type === "red_flag"
                      ? "bg-[#FFECEE] text-[#C2323A]"
                      : clause.type === "benefit"
                        ? "bg-[#E2F7EF] text-[#0B7A55]"
                        : "bg-[#F1F2F7] text-[#5B6386]"
                  }`}
                >
                  {clause.type === "red_flag" ? (
                    <Flag size={16} strokeWidth={2.2} />
                  ) : clause.type === "benefit" ? (
                    <Check size={16} strokeWidth={2.4} />
                  ) : (
                    <FileText size={16} strokeWidth={2} />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[13.5px] font-extrabold text-ink leading-snug truncate group-hover:text-indigo-600 transition-colors">
                    {clause.title}
                  </h3>
                  <p className="text-[11px] font-extrabold text-indigo-ink mt-0.5">
                    Clause {clause.clause_no} · p.{clause.page} →
                  </p>
                </div>
                {clause.type === "red_flag" ? (
                  <Chip
                    variant={
                      clause.severity === "medium"
                        ? "amb"
                        : clause.severity === "low"
                          ? "fine"
                          : "red"
                    }
                    sm
                  >
                    {clause.severity === "medium"
                      ? "Med"
                      : clause.severity === "low"
                        ? "Low"
                        : "High"}
                  </Chip>
                ) : clause.type === "benefit" ? (
                  <Chip variant="ben" sm>
                    Benefit
                  </Chip>
                ) : (
                  <Chip variant="fine" sm>
                    Note
                  </Chip>
                )}
              </Link>
            ))}
          </GlassCard>
        ) : null}
      </div>

      <DisclaimerNote />
    </PhoneShell>
  );
}
