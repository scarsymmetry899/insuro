"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Search, Plus, GitCompare, ExternalLink } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { HonestyBanner } from "@/components/ui/Badges";
import { ALL_SEED_POLICIES } from "@/lib/demo/catalog";
import type { DemoPolicy } from "@/lib/demo/seedData";
import { formatLakhs } from "@/lib/format";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "health", label: "Health" },
  { id: "motor", label: "Motor" },
  { id: "life", label: "Life" },
  { id: "travel", label: "Travel" },
  { id: "accident", label: "Accident" },
  { id: "home", label: "Home" },
  { id: "shop", label: "Shop" },
  { id: "cyber", label: "Cyber" },
] as const;

export default function PolicyLibraryPage() {
  const [policies, setPolicies] = useState<DemoPolicy[]>(ALL_SEED_POLICIES);
  const [cat, setCat] = useState<string>("all");
  const [query, setQuery] = useState("");

  useEffect(() => {
    fetch("/api/policies")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.policies?.length) setPolicies(data.policies);
      })
      .catch(() => {});
  }, []);

  const filtered = policies.filter((p) => {
    const matchCat = cat === "all" || p.category === cat;
    const matchQ =
      !query.trim() ||
      p.display_name.toLowerCase().includes(query.toLowerCase()) ||
      p.insurer.toLowerCase().includes(query.toLowerCase()) ||
      p.uin.toLowerCase().includes(query.toLowerCase());
    return matchCat && matchQ;
  });

  return (
    <PhoneShell theme="dark" showTabBar>
      <ScreenHeader
        dark
        title="Policy Library"
        subtitle={`${policies.length} wordings decoded`}
        backHref="/"
        right={
          <Link
            href="/compare?ids=family-floater-care,optima-secure-5l,arogya-plus-5l"
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-[11.5px] font-bold text-aqua-light"
          >
            <GitCompare size={14} /> Compare
          </Link>
        }
      />

      {/* Search */}
      <div className="relative mb-3">
        <Search
          size={16}
          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/45"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search policy, insurer, or UIN..."
          className="w-full h-11 rounded-2xl bg-white/[0.08] border border-white/15 pl-10 pr-4 text-[13.5px] text-white placeholder:text-white/45 focus:outline-none focus:border-aqua"
        />
      </div>

      {/* Category pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-2 mb-2">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCat(c.id)}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
              cat === c.id
                ? "bg-indigo text-white"
                : "bg-white/[0.08] text-white/70 hover:text-white"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Add PDF / URL button */}
      <Link
        href="/library/ingest"
        className="mb-3.5 flex items-center justify-center gap-2 h-11 rounded-2xl border border-dashed border-aqua/45 bg-aqua/10 text-aqua-light text-[13px] font-extrabold hover:bg-aqua/15 transition-colors"
      >
        <Plus size={16} /> Add PDF / URL (live AI X-ray)
      </Link>

      {/* Policy cards */}
      <div className="space-y-3 mb-4">
        {filtered.map((policy) => (
          <Link key={policy.id} href={`/policy/${policy.id}`} className="block">
            <GlassCard dark className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={policy.icon_3d}
                  alt=""
                  className="w-11 h-11 object-contain shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <h2 className="text-[14.5px] font-extrabold text-white truncate">
                      {policy.display_name}
                    </h2>
                    <Chip variant="soft" dark sm>
                      {formatLakhs(policy.default_sum_insured)}
                    </Chip>
                  </div>
                  <p className="text-[11px] text-white/60 truncate mt-0.5 flex items-center gap-1">
                    <span>{policy.insurer} · {policy.fetched_at}</span>
                    {policy.source_url ? <ExternalLink size={10} /> : null}
                  </p>
                  <div className="flex items-center gap-1.5 mt-1.5 flex-wrap">
                    <Chip variant="ben" dark sm icon>
                      {policy.benefit_count}
                    </Chip>
                    <Chip variant="red" dark sm icon>
                      {policy.red_flag_count}
                    </Chip>
                    <Chip variant="fine" dark sm icon>
                      {policy.fine_print_count}
                    </Chip>
                  </div>
                </div>
              </div>
              <ScoreRing score={policy.insuro_score} size={48} strokeWidth={5} dark />
            </GlassCard>
          </Link>
        ))}
      </div>

      <HonestyBanner dark />
    </PhoneShell>
  );
}
