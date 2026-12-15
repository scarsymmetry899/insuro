"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { Quote } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Segmented } from "@/components/ui/Segmented";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { DisclaimerNote } from "@/components/ui/Badges";
import { DEMO_POLICIES } from "@/lib/demo/seedData";

export default function ClauseDetailPage({
  params,
}: {
  params: Promise<{ id: string; clauseId: string }>;
}) {
  const { id, clauseId } = use(params);
  const policy = DEMO_POLICIES.find((p) => p.id === id) ?? DEMO_POLICIES[0];
  const clause =
    policy.clauses.find((c) => c.id === clauseId) ?? policy.clauses[0];

  const [lang, setLang] = useState<"en" | "hi" | "te">("en");

  const explanation =
    lang === "hi"
      ? clause?.explain_hi
      : lang === "te"
        ? clause?.explain_te
        : clause?.explain_en;

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link
          href={`/compare?ids=${policy.id},optima-secure-5l,arogya-plus-5l`}
          className="block"
        >
          <Button variant="pri">Compare policies without this cap</Button>
        </Link>
      }
    >
      <ScreenHeader
        title={clause?.title ?? "Clause Detail"}
        subtitle={`${policy.display_name} · Cl. ${clause?.clause_no ?? "—"}, p.${clause?.page ?? "—"}`}
        backHref={`/policy/${policy.id}`}
      />

      {/* Language toggle */}
      <Segmented
        className="mb-3"
        value={lang}
        onChange={setLang}
        options={[
          { value: "en", label: "English" },
          { value: "hi", label: "हिन्दी" },
          { value: "te", label: "తెలుగు" },
        ]}
      />

      {/* Plain words card */}
      <GlassCard className="mb-3 space-y-2.5">
        <div className="flex items-center justify-between">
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
              ? `${(clause.severity ?? "high").toUpperCase()} RISK`
              : clause?.type === "benefit"
                ? "BENEFIT"
                : "FINE PRINT"}
          </Chip>
          <span className="text-[11.5px] font-bold text-muted">
            Clause {clause?.clause_no} · Page {clause?.page}
          </span>
        </div>

        <div>
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-indigo-600 mb-1">
            In plain words
          </p>
          <p
            className={`text-[15px] font-bold text-ink leading-relaxed ${
              lang === "hi" ? "hi" : lang === "te" ? "te" : ""
            }`}
          >
            {explanation}
          </p>
        </div>
      </GlassCard>

      {/* Why it matters */}
      {clause?.why_it_matters ? (
        <GlassCard className="mb-3">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-danger mb-1">
            Why it matters
          </p>
          <p className="text-[13.5px] text-ink-2 leading-relaxed">
            {clause.why_it_matters}
          </p>
        </GlassCard>
      ) : null}

      {/* Exact verified quote */}
      <GlassCard className="mb-4 bg-white/60">
        <div className="flex items-center gap-1.5 text-muted mb-1.5">
          <Quote size={14} />
          <span className="text-[11px] font-extrabold uppercase tracking-wider">
            Exact policy wording (verified)
          </span>
        </div>
        <p className="text-[12.5px] text-ink-2 leading-relaxed italic">
          &ldquo;{clause?.text}&rdquo;
        </p>
      </GlassCard>

      <DisclaimerNote />
    </PhoneShell>
  );
}
