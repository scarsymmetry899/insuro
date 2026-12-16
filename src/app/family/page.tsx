"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Search,
  Check,
  Plus,
  Building2,
  Mic,
  Flag,
  ArrowRight,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { HeroCard, GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { SampleBadge } from "@/components/ui/Badges";
import { speakWithProvider } from "@/lib/voice/provider";
import { DEMO_ROHAN, WARANGAL_HOSPITALS } from "@/lib/demo/seedData";
import { loadUserSession } from "@/lib/user/session";

const TIERS = [
  { si: 300000, label: "₹3L", price: "₹799/mo" },
  { si: 500000, label: "₹5L", price: "₹1,049/mo" },
  { si: 1000000, label: "₹10L", price: "₹1,499/mo" },
];

const AVATAR_COLORS = [
  "bg-[#F59E0B]",
  "bg-[#EC4899]",
  "bg-[#4B5BFF]",
  "bg-[#2FD3C0]",
];

export default function FamilyHealthTier2Page() {
  const router = useRouter();
  const [session] = useState(() => loadUserSession());
  const [si, setSi] = useState(500000);
  const [extraMember, setExtraMember] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const activeTier = TIERS.find((t) => t.si === si) ?? TIERS[1];

  const baseFamily =
    session.mode === "user" && session.family.length > 0
      ? session.family
      : DEMO_ROHAN.family;
  const members = extraMember
    ? [...baseFamily, { id: "mother-extra", relation: "Parent", age: 58 }]
    : baseFamily;

  const speakTelugu = () => {
    const lakhs = si / 100000;
    setSpeaking(true);
    void Promise.resolve(
      speakWithProvider(
        `ఈ ఫ్యామిలీ హెల్త్ ప్లాన్ వరంగల్‌లోని క్యాష్‌లెస్ ఆసుపత్రులలో మీ కుటుంబానికి ₹${lakhs} లక్షల రక్షణ ఇస్తుంది.`,
        "te"
      )
    ).finally(() => {
      setTimeout(() => setSpeaking(false), 3000);
    });
  };

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link href="/quote" className="block">
          <Button variant="pri">
            See locked price · {activeTier.price} <ArrowRight size={17} />
          </Button>
        </Link>
      }
    >
      {/* Dark curved header matching 16_family_health_tier2 */}
      <div
        className="-mx-5 -mt-2 px-5 pt-4 pb-8 rounded-b-[36px] text-white"
        style={{
          background:
            "radial-gradient(80% 80% at 85% 0%, rgba(91,104,255,.75), transparent 60%), radial-gradient(60% 60% at 0% 40%, rgba(67,227,208,.28), transparent 65%), linear-gradient(170deg, #0A0F2C, #121A4A 70%, #18225E)",
        }}
      >
        <header className="flex items-center justify-between gap-3 pb-3.5">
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
              Family health
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              Warangal · sample
            </p>
          </div>
          <Link
            href="/library"
            aria-label="Search plans"
            className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors shrink-0"
          >
            <Search size={17} />
          </Link>
        </header>

        {/* Family avatars strip */}
        <div className="glass-dark p-3.5 rounded-[24px] grid grid-cols-5 gap-2 text-center">
          {members.map((m, idx) => (
            <div key={m.id} className="flex flex-col items-center">
              <div className="relative">
                <div
                  className={`w-12 h-12 rounded-full ${
                    AVATAR_COLORS[idx % AVATAR_COLORS.length]
                  } text-white text-[15px] font-extrabold flex items-center justify-center`}
                >
                  {m.relation[0]}
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-ok border-2 border-[#121A4A] text-white flex items-center justify-center">
                  <Check size={9} strokeWidth={3} />
                </span>
              </div>
              <p className="text-[11px] font-extrabold text-white mt-1.5 truncate w-full">
                {m.relation === "Self" ? "Rohan" : m.relation}
              </p>
              <p className="num text-[10px] font-semibold text-white/60">{m.age}</p>
            </div>
          ))}
          {!extraMember ? (
            <button
              type="button"
              onClick={() => setExtraMember(true)}
              aria-label="Add family member"
              className="flex flex-col items-center cursor-pointer group"
            >
              <div className="w-12 h-12 rounded-full border-2 border-dashed border-white/30 group-hover:border-aqua text-white/75 group-hover:text-aqua-light flex items-center justify-center transition-colors">
                <Plus size={18} />
              </div>
              <p className="text-[11px] font-bold text-white/70 mt-1.5">Add</p>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setExtraMember(false)}
              aria-label="Remove added family member"
              className="col-span-5 mt-1 text-[11px] font-bold text-aqua-light hover:underline cursor-pointer"
            >
              Added Mother (58) · Tap to remove
            </button>
          )}
        </div>
      </div>

      <div className="space-y-3 mt-3 mb-4">
        {/* Sum insured selector */}
        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-[15.5px] font-extrabold text-ink">
              Total cover (Sum insured)
            </h2>
            <span className="px-2.5 py-1 rounded-full bg-white/80 border border-line text-[11px] font-bold text-ink-2">
              Shared by family
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5">
            {TIERS.map((t) => {
              const active = si === t.si;
              return (
                <button
                  key={t.si}
                  type="button"
                  onClick={() => setSi(t.si)}
                  className={`rounded-[20px] py-3 px-2 text-center transition-all cursor-pointer ${
                    active
                      ? "bg-gradient-to-br from-[#6B78FF] to-[#3B49E6] text-white shadow-[0_14px_26px_-12px_rgba(59,73,230,0.7)]"
                      : "glass-light text-ink"
                  }`}
                >
                  <p className="num text-[18px] font-extrabold leading-none">{t.label}</p>
                  <p
                    className={`num text-[11px] font-bold mt-1 ${
                      active ? "text-white/85" : "text-muted"
                    }`}
                  >
                    {t.price}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cashless hospitals near you */}
        <GlassCard className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[15px] font-extrabold text-ink">
              Cashless hospitals near you
            </h2>
            <Chip variant="ben" sm>
              6 nearby
            </Chip>
          </div>

          <div className="divide-y divide-line">
            {WARANGAL_HOSPITALS.map((h) => (
              <div
                key={h.name}
                className="flex items-center justify-between gap-2.5 py-2.5 first:pt-1 last:pb-1"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-[#EEF0FF] text-indigo-600 flex items-center justify-center shrink-0">
                    <Building2 size={15} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[13px] font-extrabold text-ink truncate">{h.name}</p>
                    <p className="text-[11px] text-muted truncate">
                      {h.distance} · {h.area} · sample
                    </p>
                  </div>
                </div>
                <Chip variant={h.cashless ? "ben" : "amb"} sm>
                  {h.cashless ? "Cashless" : "Reimburse"}
                </Chip>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Telugu family explainer dark card */}
        <div
          role="button"
          tabIndex={0}
          onClick={speakTelugu}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              speakTelugu();
            }
          }}
          aria-label="Play family explainer in Telugu"
          className="cursor-pointer"
        >
          <HeroCard className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className={`w-11 h-11 rounded-full bg-aqua text-[#04141A] flex items-center justify-center shrink-0 shadow-[0_8px_20px_-6px_rgba(67,227,208,0.7)] ${
                  speaking ? "animate-pulse ring-4 ring-aqua/30" : ""
                }`}
              >
                <Mic size={19} />
              </div>
              <div className="min-w-0">
                <p className="te text-[14.5px] font-extrabold text-white truncate">
                  కుటుంబానికి వివరించు
                </p>
                <p className="text-[11.5px] text-white/70 truncate">
                  {speaking
                    ? "Speaking in Telugu..."
                    : "Explain to my family · Telugu voice"}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
              {[8, 16, 11, 20, 14, 18, 10].map((h, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full bg-aqua-light/80 ${
                    speaking ? "animate-pulse" : ""
                  }`}
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
          </HeroCard>
        </div>

        {/* Plan at a glance */}
        <GlassCard className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[14.5px] font-extrabold text-ink">
              {activeTier.label} plan at a glance
            </h2>
            <SampleBadge />
          </div>
          <div className="flex flex-wrap gap-1.5">
            <Chip variant="ben" sm icon>
              No room rent limit
            </Chip>
            <Chip variant="ben" sm icon>
              Cashless
            </Chip>
            <Chip variant="red" sm icon={<Flag size={10} />}>
              2 red flags
            </Chip>
            <Chip variant="fine" sm>
              20% co-pay for age 61+
            </Chip>
          </div>
        </GlassCard>
      </div>
    </PhoneShell>
  );
}
