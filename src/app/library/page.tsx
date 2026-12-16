"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Bike,
  Clock,
  ExternalLink,
  GitCompare,
  Heart,
  HeartPulse,
  Home,
  Lock,
  Search,
  Send,
  ShieldPlus,
  SlidersHorizontal,
  Store,
  Upload,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { HonestyBanner } from "@/components/ui/Badges";
import { ALL_SEED_POLICIES } from "@/lib/demo/catalog";
import type { DemoPolicy } from "@/lib/demo/seedData";
import { formatLakhs } from "@/lib/format";

type PolicyWithOptionalCSR = DemoPolicy & {
  claim_settlement_ratio?: number | null;
};

const CATEGORY_TILES = [
  { id: "health", label: "Health", icon: Heart },
  { id: "motor", label: "Motor", icon: Bike },
  { id: "life", label: "Life", icon: HeartPulse },
  { id: "travel", label: "Travel", icon: Send },
  { id: "accident", label: "Accident", icon: ShieldPlus },
  { id: "home", label: "Home", icon: Home },
  { id: "shop", label: "Shop", icon: Store },
  { id: "cyber", label: "Cyber", icon: Lock },
] as const;

export default function PolicyLibraryPage() {
  const [policies, setPolicies] = useState<PolicyWithOptionalCSR[]>(ALL_SEED_POLICIES);
  const [cat, setCat] = useState<string>(() => {
    if (typeof window === "undefined") return "all";
    return new URLSearchParams(window.location.search).get("category") || "all";
  });
  const [query, setQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState<"score" | "benefits" | "flags" | "csr">("score");

  useEffect(() => {
    fetch("/api/policies")
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data?.policies?.length) setPolicies(data.policies);
      })
      .catch(() => {});
  }, []);

  const filtered = policies
    .filter((p) => {
      const matchCat = cat === "all" || p.category === cat;
      const matchCsr =
        sortBy !== "csr" || typeof p.claim_settlement_ratio === "number";
      const matchQ =
        !query.trim() ||
        p.display_name.toLowerCase().includes(query.toLowerCase()) ||
        p.insurer.toLowerCase().includes(query.toLowerCase()) ||
        p.uin.toLowerCase().includes(query.toLowerCase());
      return matchCat && matchCsr && matchQ;
    })
    .sort((a, b) => {
      if (sortBy === "benefits") return b.benefit_count - a.benefit_count;
      if (sortBy === "flags") return a.red_flag_count - b.red_flag_count;
      if (sortBy === "csr") {
        return (b.claim_settlement_ratio ?? 0) - (a.claim_settlement_ratio ?? 0);
      }
      return b.insuro_score - a.insuro_score;
    });

  const activeCategoryLabel =
    cat === "all"
      ? "All policies"
      : CATEGORY_TILES.find((c) => c.id === cat)?.label ?? "Policies";

  return (
    <PhoneShell theme="dark" showTabBar>
      {/* Header */}
      <div className="flex items-start justify-between gap-3 pt-3 pb-4">
        <div className="min-w-0">
          <h1 className="text-[22px] font-extrabold text-white tracking-[-0.025em] leading-tight">
            Policy Library
          </h1>
          <p className="text-[12px] text-white/60 mt-0.5">
            {policies.length} wordings decoded
          </p>
        </div>

        <Link
          href="/library/ingest"
          className="btn-aqua h-10 px-3.5 rounded-full text-[12.5px] font-extrabold inline-flex items-center gap-1.5 shrink-0 transition-transform active:scale-95"
        >
          <Upload size={14} strokeWidth={2.4} />
          <span>Add PDF / URL</span>
        </Link>
      </div>

      {/* Search + Filter button */}
      <div className="flex items-center gap-2 mb-3.5">
        <div className="relative flex-1">
          <Search
            size={16}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/45"
          />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search policies, insurer, UIN..."
            className="w-full h-11 rounded-2xl bg-white/[0.08] border border-white/15 pl-10 pr-4 text-[13.5px] text-white placeholder:text-white/45 focus:outline-none focus:border-aqua"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowFilters((v) => !v)}
          aria-label="Toggle filter and compare options"
          className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
            showFilters
              ? "bg-indigo border-indigo-400 text-white"
              : "bg-white/[0.08] border-white/15 text-white/80 hover:text-white"
          }`}
        >
          <SlidersHorizontal size={17} />
        </button>
      </div>

      {/* Optional filter/sort/compare drawer */}
      {showFilters ? (
        <GlassCard dark className="p-3 mb-3.5 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-1.5 flex-wrap">
            {[
              { id: "score", label: "Top score" },
              { id: "benefits", label: "Most benefits" },
              { id: "flags", label: "Fewest flags" },
              { id: "csr", label: "CSR sourced" },
            ].map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() =>
                  setSortBy(s.id as "score" | "benefits" | "flags" | "csr")
                }
                className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer ${
                  sortBy === s.id
                    ? "bg-aqua text-[#04141A]"
                    : "bg-white/10 text-white/75"
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
          <Link
            href="/compare?ids=family-floater-care,optima-secure-5l,arogya-plus-5l"
            className="inline-flex items-center gap-1 text-[11.5px] font-extrabold text-aqua-light"
          >
            <GitCompare size={13} /> Compare 3
          </Link>
        </GlassCard>
      ) : null}

      {/* 8-tile 4x2 Category Grid */}
      <div className="grid grid-cols-4 gap-2.5 mb-4">
        {CATEGORY_TILES.map((c) => {
          const active = cat === c.id;
          return (
            <button
              key={c.id}
              type="button"
              onClick={() => setCat(active ? "all" : c.id)}
              className="flex flex-col items-center gap-1.5 cursor-pointer group"
            >
              <div
                className={`w-full h-14 rounded-2xl flex items-center justify-center border transition-all ${
                  active
                    ? "border-indigo-400/60 text-white shadow-[0_12px_24px_-10px_rgba(75,91,255,0.8)]"
                    : "bg-white/[0.07] border-white/12 text-white/80 group-hover:bg-white/[0.11]"
                }`}
                style={
                  active
                    ? {
                        background:
                          "linear-gradient(135deg, #6B78FF 0%, #4B5BFF 100%)",
                      }
                    : undefined
                }
              >
                <c.icon size={20} strokeWidth={2} />
              </div>
              <span
                className={`text-[11px] font-bold ${
                  active ? "text-white" : "text-white/65"
                }`}
              >
                {c.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Section header + Legend / quick sort pills */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5">
          <h2 className="text-[14.5px] font-extrabold text-white">
            {activeCategoryLabel} · {filtered.length}
          </h2>
          {cat !== "all" ? (
            <button
              type="button"
              onClick={() => setCat("all")}
              className="text-[11px] font-bold text-aqua-light ml-1 cursor-pointer"
            >
              Show all
            </button>
          ) : null}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => setSortBy("benefits")}
            className="cursor-pointer"
          >
            <Chip variant="ben" dark sm icon>
              Benefits
            </Chip>
          </button>
          <button
            type="button"
            onClick={() => setSortBy("flags")}
            className="cursor-pointer"
          >
            <Chip variant="red" dark sm icon>
              Flags
            </Chip>
          </button>
          <Chip variant="fine" dark sm>
            Fine print
          </Chip>
        </div>
      </div>

      {/* Policy cards */}
      <div className="space-y-3 mb-4">
        {filtered.length === 0 ? (
          <GlassCard dark className="p-5 text-center">
            <p className="text-[13.5px] font-bold text-white/80">
              No matching policies found.
            </p>
            <button
              type="button"
              onClick={() => {
                setCat("all");
                setQuery("");
                setSortBy("score");
              }}
              className="mt-2 text-[12px] font-extrabold text-aqua-light cursor-pointer"
            >
              Reset filters
            </button>
          </GlassCard>
        ) : (
          filtered.map((policy) => (
            <Link key={policy.id} href={`/policy/${policy.id}`} className="block">
              <GlassCard dark className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-2xl bg-white/[0.07] border border-white/10 flex items-center justify-center shrink-0">
                    <img
                      src={policy.icon_3d}
                      alt=""
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <h3 className="text-[15px] font-extrabold text-white truncate">
                        {policy.display_name}
                      </h3>
                      {policy.source_url ? (
                        <ExternalLink
                          size={11}
                          className="text-white/45 shrink-0"
                        />
                      ) : null}
                    </div>
                    <p className="text-[11px] text-white/55 truncate mt-0.5">
                      {policy.insurer}
                    </p>
                    <div className="flex items-center gap-1.5 mt-2 flex-wrap">
                      <span className="inline-flex items-center rounded-full px-2 py-0.5 text-[10.5px] font-bold bg-white/10 text-white/90 border border-white/15 num">
                        {formatLakhs(policy.default_sum_insured)}
                      </span>
                      <Chip variant="ben" dark sm icon>
                        {policy.benefit_count}
                      </Chip>
                      <Chip variant="red" dark sm icon>
                        {policy.red_flag_count}
                      </Chip>
                      <Chip variant="fine" dark sm>
                        {policy.fine_print_count}
                      </Chip>
                      {typeof policy.claim_settlement_ratio === "number" ? (
                        <Chip variant="ok" dark sm>
                          CSR {policy.claim_settlement_ratio}%
                        </Chip>
                      ) : null}
                    </div>
                  </div>
                </div>
                <ScoreRing
                  score={policy.insuro_score}
                  size={50}
                  strokeWidth={5}
                  dark
                />
              </GlassCard>
            </Link>
          ))
        )}
      </div>

      {/* Recent dashed strip */}
      <div className="rounded-2xl border border-dashed border-white/20 bg-white/[0.03] px-3.5 py-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar mb-3.5">
        <span className="inline-flex items-center gap-1.5 text-[11.5px] font-bold text-white/75 shrink-0">
          <Clock size={13} className="text-aqua-light" /> Recent
        </span>
        <Link
          href="/policy/two-wheeler-shield"
          className="px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/12 text-[11px] font-bold text-white/80 whitespace-nowrap"
        >
          Bike · 2 days ago
        </Link>
        <Link
          href="/merchant/shop-shield"
          className="px-2.5 py-1 rounded-full bg-white/[0.08] border border-white/12 text-[11px] font-bold text-white/80 whitespace-nowrap"
        >
          Shop · 1 wk ago
        </Link>
      </div>

      <HonestyBanner dark />
    </PhoneShell>
  );
}
