"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, ShieldCheck, Sparkles, UserCheck } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { Logo } from "@/components/ui/Logo";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import {
  getDemoSession,
  saveUserSession,
  type FamilyMember,
  type PolicyCat,
} from "@/lib/user/session";

const FAMILY_OPTIONS = [
  { id: "self", label: "Self", relation: "Self", defaultAge: 30 },
  { id: "spouse", label: "Spouse", relation: "Spouse", defaultAge: 28 },
  { id: "father", label: "Father", relation: "Father", defaultAge: 60 },
  { id: "mother", label: "Mother", relation: "Mother", defaultAge: 56 },
  { id: "child", label: "Child", relation: "Child", defaultAge: 6 },
];

const EXISTING_COVERS: { id: PolicyCat; label: string }[] = [
  { id: "health", label: "Health" },
  { id: "motor", label: "Bike / Car" },
  { id: "life", label: "Term Life" },
  { id: "accident", label: "Accident" },
  { id: "shop", label: "Shop / Business" },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [lang, setLang] = useState<"en" | "hi" | "te">("en");
  const [selectedFamily, setSelectedFamily] = useState<string[]>(["self"]);
  const [owned, setOwned] = useState<PolicyCat[]>([]);
  const [error, setError] = useState<string | null>(null);

  const toggleFamily = (id: string) => {
    setSelectedFamily((prev) =>
      prev.includes(id) ? (prev.length > 1 ? prev.filter((x) => x !== id) : prev) : [...prev, id]
    );
  };

  const toggleCover = (id: PolicyCat) => {
    setOwned((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name to create your personal dashboard.");
      return;
    }

    const family: FamilyMember[] = selectedFamily.map((fid, idx) => {
      const opt = FAMILY_OPTIONS.find((f) => f.id === fid)!;
      return {
        id: `fm-${fid}-${idx}`,
        name: fid === "self" ? name.trim() : opt.label,
        relation: opt.relation,
        age: opt.defaultAge,
        is_nominee: fid === "spouse",
      };
    });

    saveUserSession({
      mode: "user",
      name: name.trim(),
      city: city.trim() || "India",
      language: lang,
      family,
      ownedCategories: owned,
      uploadedPolicyIds: [],
      createdAt: new Date().toISOString(),
    });

    router.push("/");
  };

  const handleDemo = () => {
    saveUserSession(getDemoSession());
    router.push("/");
  };

  return (
    <PhoneShell theme="dark">
      <div className="pt-4 pb-3 flex items-center justify-between">
        <Logo dark size={32} />
        <span className="text-[11px] font-bold text-aqua-light inline-flex items-center gap-1">
          <Sparkles size={12} /> No spam · No calls
        </span>
      </div>

      <div className="mb-4">
        <h1 className="text-[24px] font-extrabold text-white tracking-[-0.03em] leading-tight">
          Welcome to Insuro
        </h1>
        <p className="text-[13px] text-white/70 mt-1">
          Tell us a little about you so we show only your real policies, cover gaps, and claims — no sample clutter.
        </p>
      </div>

      <form onSubmit={handleRegister} className="space-y-3.5">
        <GlassCard dark className="space-y-3">
          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-white/65 mb-1">
              Your Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError(null);
              }}
              placeholder="e.g. Abhiteja"
              className="w-full h-11 rounded-xl bg-white/10 border border-white/15 px-3.5 text-[13.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-aqua"
            />
          </div>

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-white/65 mb-1">
              City
            </label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="e.g. Hyderabad, Bengaluru, Warangal"
              className="w-full h-11 rounded-xl bg-white/10 border border-white/15 px-3.5 text-[13.5px] text-white placeholder:text-white/40 focus:outline-none focus:border-aqua"
            />
          </div>

          <div>
            <label className="block text-[11px] font-extrabold uppercase tracking-wider text-white/65 mb-1.5">
              Preferred Language
            </label>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { id: "en", label: "English" },
                  { id: "hi", label: "हिन्दी" },
                  { id: "te", label: "తెలుగు" },
                ] as const
              ).map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLang(l.id)}
                  className={`h-9 rounded-xl text-[12px] font-bold cursor-pointer transition-colors ${
                    lang === l.id
                      ? "bg-aqua text-[#04141A]"
                      : "bg-white/10 text-white/75"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>
          </div>
        </GlassCard>

        <GlassCard dark className="space-y-2.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/65">
            Who are you protecting?
          </p>
          <div className="flex flex-wrap gap-2">
            {FAMILY_OPTIONS.map((f) => {
              const active = selectedFamily.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => toggleFamily(f.id)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                    active
                      ? "bg-indigo text-white border border-indigo-400"
                      : "bg-white/[0.07] text-white/70 border border-white/12"
                  }`}
                >
                  {active ? <Check size={12} /> : null}
                  {f.label}
                </button>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard dark className="space-y-2.5">
          <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/65">
            Policies you already have (optional)
          </p>
          <div className="flex flex-wrap gap-2">
            {EXISTING_COVERS.map((c) => {
              const active = owned.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => toggleCover(c.id)}
                  className={`px-3 py-1.5 rounded-full text-[12px] font-bold inline-flex items-center gap-1 cursor-pointer ${
                    active
                      ? "bg-aqua/20 text-aqua-light border border-aqua/40"
                      : "bg-white/[0.07] text-white/70 border border-white/12"
                  }`}
                >
                  {active ? <Check size={12} /> : null}
                  {c.label}
                </button>
              );
            })}
          </div>
        </GlassCard>

        {error ? (
          <div className="rounded-2xl bg-danger/20 border border-danger/35 px-3.5 py-2.5 text-[12px] text-[#FF9A9A]">
            {error}
          </div>
        ) : null}

        <Button type="submit" variant="aqua">
          <UserCheck size={17} /> Start my Insuro dashboard <ArrowRight size={16} />
        </Button>
      </form>

      <div className="mt-4 pt-3 border-t border-white/10 text-center space-y-2">
        <button
          type="button"
          onClick={handleDemo}
          className="text-[12px] font-bold text-white/65 hover:text-aqua-light cursor-pointer inline-flex items-center gap-1.5"
        >
          <ShieldCheck size={14} /> Judge or reviewer? Load Rohan Sample Demo
        </button>
      </div>
    </PhoneShell>
  );
}
