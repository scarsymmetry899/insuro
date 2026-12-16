"use client";

import React from "react";
import Link from "next/link";
import { Bell, Heart, Shield, ShieldAlert, ShieldPlus } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Chip } from "@/components/ui/Chip";
import { DEMO_CLAIM_2048, DEMO_ROHAN } from "@/lib/demo/seedData";

export default function HomeDashboardPage() {
  return (
    <PhoneShell theme="dark" showTabBar>
      {/* Top bar: RS avatar + greeting + shield/bell icons */}
      <div className="flex items-center justify-between pt-3 pb-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-[14px] text-white shrink-0 shadow-[0_6px_16px_-4px_rgba(245,158,66,0.5)]"
            style={{
              background: "linear-gradient(135deg, #F8B05C 0%, #E8822A 100%)",
            }}
            aria-hidden="true"
          >
            RS
          </div>
          <div className="min-w-0">
            <p className="text-[11.5px] font-semibold text-white/65 leading-tight">
              Good evening
            </p>
            <h1 className="text-[18px] font-extrabold text-white tracking-[-0.02em] leading-tight truncate">
              {DEMO_ROHAN.name}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/superapp"
            aria-label="Open sample super-app concept"
            className="w-10 h-10 rounded-[14px] flex items-center justify-center text-white shadow-[0_8px_20px_-6px_rgba(75,91,255,0.65)] transition-transform active:scale-95"
            style={{
              background: "linear-gradient(135deg, #6B78FF 0%, #4B5BFF 100%)",
            }}
          >
            <Shield size={18} strokeWidth={2.2} />
          </Link>
          <Link
            href="/renewals"
            aria-label="Renewal and claim alerts"
            className="relative w-10 h-10 rounded-[14px] bg-white/[0.08] border border-white/[0.14] flex items-center justify-center text-white transition-transform active:scale-95"
          >
            <Bell size={18} strokeWidth={2.1} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-aqua ring-2 ring-[#0A0F2C]" />
          </Link>
        </div>
      </div>

      {/* Protection Score Hero Card */}
      <div
        className="rounded-[24px] p-4 mb-4 border border-white/15 relative overflow-hidden"
        style={{
          background:
            "linear-gradient(145deg, rgba(75,91,255,0.28) 0%, rgba(22,32,84,0.78) 55%, rgba(14,20,56,0.9) 100%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,0.18), 0 20px 40px -20px rgba(0,0,0,0.7)",
        }}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-white/60">
              Protection score
            </p>
            <h2 className="text-[22px] font-extrabold text-white tracking-[-0.025em] leading-[1.15] mt-1.5">
              {DEMO_ROHAN.protection_label}
            </h2>
            <div className="flex flex-wrap items-center gap-2 mt-3.5">
              <span className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold bg-white/10 text-white/90 border border-white/15">
                3 policies
              </span>
              <Chip variant="red" dark sm>
                5 flags
              </Chip>
            </div>
          </div>

          <ScoreRing
            score={DEMO_ROHAN.protection_score}
            size={104}
            strokeWidth={8}
            dark
            sublabel="OF 100"
          />
        </div>
      </div>

      {/* Cover gaps (2) */}
      <div className="mb-2.5 flex items-center justify-between">
        <h2 className="text-[15px] font-extrabold text-white tracking-[-0.01em]">
          Cover gaps
        </h2>
        <span className="num text-[13px] font-extrabold text-aqua-light">2</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3.5">
        <Link href="/library?category=accident" className="block">
          <GlassCard dark className="p-3.5 h-full flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="w-9 h-9 rounded-xl bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/80">
                <ShieldPlus size={17} />
              </div>
              <Chip variant="red" dark sm>
                Gap
              </Chip>
            </div>
            <div className="mt-3">
              <p className="text-[13.5px] font-extrabold text-white leading-snug">
                No accident cover
              </p>
              <p className="text-[12px] font-bold text-aqua-light mt-1.5">
                See plans →
              </p>
            </div>
          </GlassCard>
        </Link>

        <Link
          href="/compare?ids=family-floater-care,optima-secure-5l,arogya-plus-5l"
          className="block"
        >
          <GlassCard dark className="p-3.5 h-full flex flex-col justify-between">
            <div className="flex items-center justify-between gap-2">
              <div className="w-9 h-9 rounded-xl bg-white/[0.08] border border-white/10 flex items-center justify-center text-white/80">
                <Heart size={17} />
              </div>
              <Chip variant="red" dark sm>
                Gap
              </Chip>
            </div>
            <div className="mt-3">
              <p className="text-[13.5px] font-extrabold text-white leading-snug">
                Low health cover
              </p>
              <p className="text-[12px] font-bold text-aqua-light mt-1.5">
                Compare top-ups →
              </p>
            </div>
          </GlassCard>
        </Link>
      </div>

      {/* Bike cover · 6 days left */}
      <Link href="/renewals" className="block mb-3.5">
        <div className="rounded-[22px] px-3.5 py-3 bg-[rgba(245,165,36,0.12)] border border-[rgba(245,165,36,0.28)] flex items-center justify-between gap-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-11 h-11 rounded-2xl bg-black/25 border border-[rgba(245,165,36,0.22)] flex items-center justify-center shrink-0">
              <img
                src="/3d/bike.png"
                alt=""
                className="w-9 h-9 object-contain"
              />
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

      {/* Claim CLM-2048 */}
      <Link href={`/claims/${DEMO_CLAIM_2048.id}/documents`} className="block mb-4">
        <GlassCard dark className="p-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <ScoreRing
              score={60}
              size={52}
              strokeWidth={5}
              dark
              label="3/5"
            />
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

      {/* Your policies (3-col grid with 3D icons) */}
      <div className="mb-2.5 flex items-center justify-between">
        <h2 className="text-[15px] font-extrabold text-white tracking-[-0.01em]">
          Your policies
        </h2>
        <Link
          href="/library"
          className="text-[12.5px] font-bold text-aqua-light hover:underline"
        >
          See all
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-2.5 mb-4">
        {[
          {
            href: "/policy/family-floater-care",
            img: "/3d/family.png",
            label: "Family Health",
          },
          {
            href: "/policy/two-wheeler-shield",
            img: "/3d/bike.png",
            label: "Two-wheeler",
          },
          {
            href: "/merchant/shop-shield",
            img: "/3d/shop.png",
            label: "Shop Shield",
          },
        ].map((item) => (
          <Link key={item.label} href={item.href} className="block">
            <GlassCard dark className="p-2.5 text-center flex flex-col items-center gap-1.5 h-full">
              <img
                src={item.img}
                alt=""
                className="w-11 h-11 object-contain"
              />
              <span className="text-[11.5px] font-bold text-white/90 leading-tight">
                {item.label}
              </span>
            </GlassCard>
          </Link>
        ))}
      </div>

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-white/45 pb-1">
        <ShieldAlert size={12} />
        <span>Rohan Sample · All demo records are fictional samples.</span>
      </div>
    </PhoneShell>
  );
}
