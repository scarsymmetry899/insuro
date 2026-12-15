"use client";

import React, { use, useEffect, useState } from "react";
import Link from "next/link";
import { ChevronRight, ShieldAlert, HelpCircle } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { HeroCard, GlassCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Segmented } from "@/components/ui/Segmented";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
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
  const [policy, setPolicy] = useState<DemoPolicy>(() => findPolicySync(id));
  const [tab, setTab] = useState<"red_flag" | "benefit" | "fine_print">("red_flag");
  const [showHowScore, setShowHowScore] = useState(false);

  useEffect(() => {
    setPolicy(findPolicySync(id));
    fetch("/api/policies")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        const found = (data?.policies as DemoPolicy[] | undefined)?.find((p) => p.id === id);
        if (found) setPolicy(found);
      })
      .catch(() => {});
  }, [id]);

  const clauses = policy.clauses.filter((c) => c.type === tab);

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link href={`/policy/${policy.id}/value`} className="block">
          <Button variant="aqua">See real cover value</Button>
        </Link>
      }
    >
      <ScreenHeader
        title={policy.display_name}
        subtitle={`Policy X-ray · ${formatLakhs(policy.default_sum_insured)}`}
        backHref="/library"
      />

      {/* Hero verdict card */}
      <HeroCard className="mb-3.5">
        <div className="flex items-center gap-4">
          <ScoreRing score={policy.insuro_score} size={76} strokeWidth={7} dark />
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
                <HelpCircle size={12} /> How score works
              </button>
            </div>
            <h2 className="text-[19px] font-extrabold text-white leading-tight mt-0.5">
              {policy.verdict}
            </h2>
            <p className="text-[11.5px] text-white/65 mt-1">
              {policy.page_count} pages · {policy.clause_count} clauses analysed
            </p>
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
      </HeroCard>

      {/* Tabs */}
      <Segmented
        className="mb-3.5"
        value={tab}
        onChange={setTab}
        options={[
          { value: "red_flag", label: "Red flags", count: policy.red_flag_count },
          { value: "benefit", label: "Benefits", count: policy.benefit_count },
          { value: "fine_print", label: "Fine print", count: policy.fine_print_count },
        ]}
      />

      {/* Clauses list */}
      <div className="space-y-2.5 mb-4">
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
        ) : (
          clauses.map((clause) => (
            <Link
              key={clause.id}
              href={`/policy/${policy.id}/clause/${clause.id}`}
              className="block"
            >
              <GlassCard className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 flex-wrap mb-1">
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
                        icon
                      >
                        {clause.severity ? `${clause.severity.toUpperCase()} FLAG` : "RED FLAG"}
                      </Chip>
                    ) : clause.type === "benefit" ? (
                      <Chip variant="ben" sm icon>
                        BENEFIT
                      </Chip>
                    ) : (
                      <Chip variant="fine" sm icon>
                        FINE PRINT
                      </Chip>
                    )}
                    <span className="text-[11px] font-bold text-muted">
                      Cl. {clause.clause_no} · p.{clause.page}
                    </span>
                  </div>
                  <h3 className="text-[14.5px] font-extrabold text-ink leading-snug">
                    {clause.title}
                  </h3>
                  <p className="text-[12.5px] text-ink-2 leading-snug mt-1 line-clamp-2">
                    {clause.explain_en}
                  </p>
                </div>
                <ChevronRight size={18} className="text-muted shrink-0 mt-2" />
              </GlassCard>
            </Link>
          ))
        )}
      </div>

      <DisclaimerNote />
    </PhoneShell>
  );
}
