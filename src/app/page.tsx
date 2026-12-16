"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Bell,
  FileUp,
  Heart,
  Shield,
  ShieldAlert,
  ShieldPlus,
  ArrowRight,
  LogOut,
  FileText,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Chip } from "@/components/ui/Chip";
import { DEMO_CLAIM_2048 } from "@/lib/demo/seedData";
import { ALL_SEED_POLICIES } from "@/lib/demo/catalog";
import {
  clearUserSession,
  computeUserProtection,
  loadUserSession,
  type UserSession,
} from "@/lib/user/session";

export default function HomeDashboardPage() {
  const router = useRouter();
  const [session, setSession] = useState<UserSession | null>(null);

  useEffect(() => {
    const s = loadUserSession();
    if (s.mode === "guest") {
      router.replace("/onboarding");
      return;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSession(s);
  }, [router]);

  if (!session) {
    return (
      <PhoneShell theme="dark">
        <div className="py-24 text-center text-white/70 text-[13px] font-bold">
          Loading your Insuro dashboard...
        </div>
      </PhoneShell>
    );
  }

  const isDemo = session.mode === "demo";
  const protection = computeUserProtection(session);
  const initials = session.name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || "")
    .join("") || "IN";

  const uploadedPolicies = session.uploadedPolicyIds
    .map((pid) => {
      if (typeof window !== "undefined") {
        try {
          const cached = sessionStorage.getItem(`insuro_policy_${pid}`);
          if (cached) return JSON.parse(cached);
        } catch {
          // Ignore
        }
      }
      return ALL_SEED_POLICIES.find((p) => p.id === pid) ?? null;
    })
    .filter(Boolean);

  return (
    <PhoneShell theme="dark" showTabBar>
      {/* Top bar */}
      <div className="flex items-center justify-between pt-3 pb-4">
        <Link
          href="/profile"
          aria-label="Open profile and privacy settings"
          className="flex items-center gap-3 min-w-0 group"
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-[14px] text-white shrink-0 shadow-[0_6px_16px_-4px_rgba(245,158,66,0.5)] transition-transform group-active:scale-95"
            style={{
              background: "linear-gradient(135deg, #F8B05C 0%, #E8822A 100%)",
            }}
            aria-hidden="true"
          >
            {initials}
          </div>
          <div className="min-w-0">
            <p className="text-[11.5px] font-semibold text-white/65 leading-tight">
              {session.city}
            </p>
            <h1 className="text-[18px] font-extrabold text-white tracking-[-0.02em] leading-tight truncate group-hover:text-aqua-light transition-colors">
              {session.name}
            </h1>
          </div>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          {isDemo ? (
            <button
              type="button"
              onClick={() => {
                clearUserSession();
                router.push("/onboarding");
              }}
              className="h-9 px-2.5 rounded-xl bg-white/10 border border-white/15 text-[11px] font-bold text-white/80 hover:text-white inline-flex items-center gap-1 cursor-pointer"
              title="Exit demo & register your own profile"
            >
              <LogOut size={13} /> Exit demo
            </button>
          ) : null}
          <Link
            href="/superapp"
            title="Super-app integration concept"
            aria-label="Open super-app integration concept"
            className="w-10 h-10 rounded-[14px] flex items-center justify-center text-white shadow-[0_8px_20px_-6px_rgba(75,91,255,0.65)] transition-transform active:scale-95"
            style={{
              background: "linear-gradient(135deg, #6B78FF 0%, #4B5BFF 100%)",
            }}
          >
            <Shield size={18} strokeWidth={2.2} />
          </Link>
          <Link
            href={isDemo ? "/claims/clm-2048/documents" : "/claims/new"}
            title="Claims & alerts"
            aria-label="Open claims"
            className="relative w-10 h-10 rounded-[14px] bg-white/[0.08] border border-white/[0.14] flex items-center justify-center text-white/85 transition-transform active:scale-95"
          >
            <Bell size={18} strokeWidth={2} />
            {isDemo ? (
              <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-aqua ring-2 ring-[#0A0F2C]" />
            ) : null}
          </Link>
        </div>
      </div>

      {/* Protection Score Hero Card */}
      <GlassCard dark className="mb-3.5 p-[18px]">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="eyebrow text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/60">
              Protection score
            </p>
            <h2 className="text-[22px] font-extrabold text-white tracking-[-0.025em] leading-[1.15] mt-1">
              {protection.label}
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 mt-3">
              <Chip variant="soft" dark sm>
                {isDemo
                  ? "3 policies"
                  : `${session.ownedCategories.length + session.uploadedPolicyIds.length} policies`}
              </Chip>
              <Chip variant="fine" dark sm>
                {session.family.length} {session.family.length === 1 ? "member" : "members"}
              </Chip>
            </div>
          </div>

          <ScoreRing
            score={protection.score}
            size={104}
            strokeWidth={8}
            dark
            sublabel="OF 100"
          />
        </div>
      </GlassCard>

      {/* Prominent Upload Your Policy PDF CTA */}
      <Link href="/library/ingest" className="block mb-4">
        <div className="rounded-[22px] p-3.5 bg-gradient-to-r from-indigo/30 via-indigo/20 to-aqua/15 border border-aqua/35 flex items-center justify-between gap-3 shadow-[0_12px_28px_-14px_rgba(67,227,208,0.45)] transition-transform active:scale-[0.99]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-aqua text-[#04141A] flex items-center justify-center shrink-0">
              <FileUp size={20} strokeWidth={2.4} />
            </div>
            <div className="min-w-0">
              <h2 className="text-[14.5px] font-extrabold text-white leading-tight">
                Upload Your Policy PDF
              </h2>
              <p className="text-[11.5px] text-white/75 leading-snug mt-0.5">
                AI decodes benefits, red flags &amp; real payout in seconds
              </p>
            </div>
          </div>
          <span className="btn-aqua px-3 py-2 rounded-xl text-[12px] font-extrabold shrink-0">
            Scan PDF
          </span>
        </div>
      </Link>

      {/* Cover gaps */}
      {protection.gaps.length > 0 ? (
        <>
          <div className="mb-2.5 flex items-center justify-between">
            <h2 className="text-[15px] font-extrabold text-white tracking-[-0.01em]">
              Cover gaps
            </h2>
            <span className="num text-[13px] font-extrabold text-aqua-light">
              {protection.gaps.length}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 mb-3.5">
            {protection.gaps.map((gap, idx) => (
              <Link key={gap.id} href={gap.href} className="block">
                <GlassCard dark className="p-3.5 h-full flex flex-col justify-between gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-9 h-9 rounded-xl bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/80">
                      {idx === 0 ? <ShieldPlus size={17} /> : <Heart size={17} />}
                    </div>
                    <Chip variant="red" dark sm>
                      Gap
                    </Chip>
                  </div>
                  <div>
                    <p className="text-[13.5px] font-extrabold text-white leading-snug">
                      {gap.title}
                    </p>
                    <p className="text-[11.5px] font-bold text-aqua-light mt-1">
                      {gap.cta} →
                    </p>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </>
      ) : null}

      {/* Demo-only: Bike renewal & CLM-2048 */}
      {isDemo ? (
        <>
          <Link href="/renewals" className="block mb-3.5">
            <div className="rounded-[22px] px-3.5 py-3 bg-[rgba(245,165,36,0.12)] border border-[rgba(245,165,36,0.28)] flex items-center justify-between gap-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-11 h-11 rounded-2xl bg-black/25 border border-[rgba(245,165,36,0.22)] flex items-center justify-center shrink-0">
                  <img src="/3d/bike.png" alt="" className="w-9 h-9 object-contain" />
                </div>
                <p className="text-[13.5px] font-extrabold text-white leading-snug">
                  Bike cover · 6 days left
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="num px-2.5 py-1 rounded-full bg-[rgba(245,165,36,0.16)] border border-[rgba(245,165,36,0.32)] text-[#FFCB73] text-[11.5px] font-extrabold">
                  ₹2,184
                </span>
                <span className="px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-white text-[12px] font-bold">
                  View
                </span>
              </div>
            </div>
          </Link>

          <Link href={`/claims/${DEMO_CLAIM_2048.id}/documents`} className="block mb-4">
            <GlassCard dark className="p-3.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <ScoreRing score={60} size={52} strokeWidth={5} dark label="3/5" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[14px] font-extrabold text-white">
                      Claim {DEMO_CLAIM_2048.claim_no}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-aqua shrink-0" />
                    <Chip variant="ok" dark sm>
                      Live
                    </Chip>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="w-4.5 h-4.5 rounded-full bg-indigo text-[9px] font-extrabold text-white inline-flex items-center justify-center shrink-0">
                      AM
                    </span>
                    <span className="text-[12px] text-white/65 truncate">
                      Bill review · by 19 Dec
                    </span>
                  </div>
                </div>
              </div>
              <span className="text-[12.5px] font-extrabold text-aqua-light shrink-0">
                Track →
              </span>
            </GlassCard>
          </Link>
        </>
      ) : null}

      {/* Your policies */}
      <div className="mb-2.5 flex items-center justify-between">
        <h2 className="text-[15px] font-extrabold text-white tracking-[-0.01em]">
          Your policies
        </h2>
        <Link href="/library" className="text-[12.5px] font-bold text-aqua-light hover:underline">
          Browse 100+ →
        </Link>
      </div>

      {isDemo ? (
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          {[
            { href: "/policy/family-floater-care", img: "/3d/family.png", label: "Family Health" },
            { href: "/policy/two-wheeler-shield", img: "/3d/bike.png", label: "Two-wheeler" },
            { href: "/merchant/shop-shield", img: "/3d/shop.png", label: "Shop Shield" },
          ].map((item) => (
            <Link key={item.label} href={item.href} className="block">
              <GlassCard dark className="p-2.5 text-center flex flex-col items-center gap-1.5 h-full">
                <img src={item.img} alt="" className="w-11 h-11 object-contain" />
                <span className="text-[11.5px] font-bold text-white/90 leading-tight">
                  {item.label}
                </span>
              </GlassCard>
            </Link>
          ))}
        </div>
      ) : uploadedPolicies.length > 0 ? (
        <div className="space-y-2.5 mb-4">
          {uploadedPolicies.map((pol) => (
            <Link key={pol.id} href={`/policy/${pol.id}`} className="block">
              <GlassCard dark className="p-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-aqua-light shrink-0">
                    <FileText size={18} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[14px] font-extrabold text-white truncate">
                      {pol.display_name}
                    </p>
                    <p className="text-[11.5px] text-white/60 truncate">{pol.verdict}</p>
                  </div>
                </div>
                <ScoreRing score={pol.insuro_score} size={44} strokeWidth={4} dark />
              </GlassCard>
            </Link>
          ))}
        </div>
      ) : (
        <GlassCard dark className="p-4 mb-4 text-center space-y-2">
          <p className="text-[13px] font-bold text-white/80">
            No personal policies uploaded yet
          </p>
          <p className="text-[11.5px] text-white/55">
            Upload your policy PDF above or browse the library to X-ray any Indian plan.
          </p>
          <div className="flex justify-center gap-2 pt-1">
            <Link
              href="/claims/new"
              className="px-3 py-1.5 rounded-xl bg-white/10 text-[11.5px] font-bold text-white"
            >
              Ask Claim Helper
            </Link>
            <Link
              href="/quote"
              className="px-3 py-1.5 rounded-xl bg-indigo text-[11.5px] font-bold text-white"
            >
              Get Voice Quote
            </Link>
          </div>
        </GlassCard>
      )}

      {/* How Insuro works (4 easy steps) */}
      <GlassCard dark className="p-4 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-[14.5px] font-extrabold text-white tracking-[-0.01em]">
            How Insuro works
          </h2>
          <span className="text-[11px] font-bold text-aqua-light">4 easy steps</span>
        </div>
        <div className="space-y-2.5">
          {[
            {
              step: "1",
              title: "Upload or pick a policy",
              desc: "Add your own PDF or browse our Indian policy library.",
              href: "/library/ingest",
            },
            {
              step: "2",
              title: "Check Real Cover Value",
              desc: "See what a policy actually pays after room-rent & co-pay cuts.",
              href: "/policy/family-floater-care/value",
            },
            {
              step: "3",
              title: "Ask Claim Helper before/during a claim",
              desc: "Know if you're covered, payout estimate & exact documents needed.",
              href: "/claims/new",
            },
            {
              step: "4",
              title: "Fight rejections with Claim Advocate",
              desc: "AI rebuts unfair rejections using policy clauses & IRDAI rules.",
              href: "/claims/clm-2048/advocate",
            },
          ].map((item) => (
            <Link
              key={item.step}
              href={item.href}
              className="flex items-start gap-2.5 p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.06] transition-colors"
            >
              <span className="w-5 h-5 rounded-full bg-aqua/20 border border-aqua/40 text-aqua-light text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                {item.step}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-[12.5px] font-extrabold text-white leading-snug">
                  {item.title}
                </p>
                <p className="text-[11.5px] text-white/65 leading-snug mt-0.5">
                  {item.desc}
                </p>
              </div>
              <ArrowRight size={14} className="text-white/40 shrink-0 mt-1" />
            </Link>
          ))}
        </div>
      </GlassCard>

      {isDemo ? (
        <div className="flex items-center justify-center gap-1.5 text-[11px] text-white/45 pb-1">
          <ShieldAlert size={12} />
          <span>Rohan Sample · Demo mode active.</span>
        </div>
      ) : null}
    </PhoneShell>
  );
}
