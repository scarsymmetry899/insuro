"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Check,
  Clock,
  X,
  Briefcase,
  Shield,
  Zap,
  ArrowRight,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { formatINR } from "@/lib/format";

function PaySuccessInner() {
  const searchParams = useSearchParams();
  const initialAdded = searchParams.get("tripCover") === "1";
  const amountParam = Number(searchParams.get("amount")) || 1240;
  const priceParam = Number(searchParams.get("coverPrice")) || 19;

  const [toggleOn, setToggleOn] = useState(true);
  const [protectedTrip, setProtectedTrip] = useState(initialAdded);
  const [delayTriggered, setDelayTriggered] = useState(false);

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="space-y-2 text-center">
          {!protectedTrip ? (
            <Button
              variant="pri"
              onClick={() => {
                setToggleOn(true);
                setProtectedTrip(true);
              }}
            >
              <Shield size={17} /> Add trip cover for {formatINR(priceParam)}
            </Button>
          ) : (
            <Link href="/" className="block">
              <Button variant="aqua">Done · Back to Insuro Home</Button>
            </Link>
          )}
          <Link
            href="/"
            className="inline-block text-[12.5px] font-bold text-muted hover:text-ink"
          >
            No thanks
          </Link>
        </div>
      }
    >
      {/* Top UPI success header */}
      <div className="text-center pt-5 pb-4 space-y-1.5">
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#2FD3C0] to-[#16B37E] text-white flex items-center justify-center mx-auto shadow-[0_14px_28px_-10px_rgba(22,179,126,0.55)]">
          <Check size={32} strokeWidth={3} />
        </div>
        <p className="text-[12.5px] font-bold text-muted pt-1">
          Paid via UPI · simulated
        </p>
        <p className="num text-[38px] font-extrabold text-ink leading-none">
          {formatINR(amountParam)}
        </p>
        <p className="text-[12.5px] font-bold text-ink-2">
          ✈ Sample Travels · Bus · 18 Dec
        </p>
      </div>

      {/* Dark Moment-of-Need Hero Card matching 09_upi_success_trip_cover */}
      <div
        className="rounded-[26px] p-4 text-white shadow-[0_22px_44px_-20px_rgba(10,15,44,0.7)] border border-white/12 space-y-3.5 mb-3"
        style={{
          background:
            "radial-gradient(90% 80% at 90% 10%, rgba(91,104,255,.45), transparent 60%), linear-gradient(165deg, #0D1438, #141E52)",
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <LogoMark size={24} />
            <span className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-aqua-light">
              Insuro · Moment of need
            </span>
          </div>
          <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10.5px] font-bold text-white/85">
            Concept
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <h2 className="text-[22px] font-extrabold leading-tight tracking-[-0.02em]">
            Protect your
            <br />
            18 Dec trip
          </h2>
          <img
            src="/3d/plane.png"
            alt="Trip protection"
            className="w-24 h-20 object-contain shrink-0"
          />
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div className="rounded-2xl bg-white/[0.07] border border-white/10 p-2.5 text-center space-y-1">
            <div className="w-7 h-7 rounded-full bg-aqua/20 text-aqua-light flex items-center justify-center mx-auto">
              <Clock size={14} />
            </div>
            <p className="text-[11px] font-bold text-white">Delay ₹500</p>
          </div>
          <div className="rounded-2xl bg-white/[0.07] border border-white/10 p-2.5 text-center space-y-1">
            <div className="w-7 h-7 rounded-full bg-aqua/20 text-aqua-light flex items-center justify-center mx-auto">
              <X size={14} />
            </div>
            <p className="text-[11px] font-bold text-white">Cancellation</p>
          </div>
          <div className="rounded-2xl bg-white/[0.07] border border-white/10 p-2.5 text-center space-y-1">
            <div className="w-7 h-7 rounded-full bg-aqua/20 text-aqua-light flex items-center justify-center mx-auto">
              <Briefcase size={14} />
            </div>
            <p className="text-[11px] font-bold text-white">Lost bag</p>
          </div>
        </div>

        {/* Toggle bar */}
        <div
          onClick={() => setToggleOn((v) => !v)}
          className={`rounded-2xl border px-3.5 py-2.5 flex items-center justify-between gap-3 cursor-pointer transition-colors ${
            toggleOn
              ? "bg-white/[0.11] border-aqua/40"
              : "bg-white/[0.06] border-white/12"
          }`}
        >
          <div className="flex items-baseline gap-2">
            <span className="num text-[22px] font-extrabold text-white">
              {formatINR(priceParam)}
            </span>
            <span className="text-[11.5px] font-semibold text-white/70">
              one-time · incl. GST · {toggleOn ? "Selected" : "Off"}
            </span>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={toggleOn}
            aria-label="Toggle trip cover"
            onClick={(e) => {
              e.stopPropagation();
              setToggleOn((v) => !v);
            }}
            className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
              toggleOn ? "bg-aqua-600" : "bg-white/20"
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                toggleOn ? "translate-x-5" : "translate-x-0"
              }`}
            />
          </button>
        </div>

        {protectedTrip ? (
          <div className="space-y-2 pt-1">
            <div className="rounded-2xl bg-ok/20 border border-ok/35 px-3.5 py-2.5 text-[12px] font-bold text-[#6EE7BE]">
              Trip covered! Zero claim form needed for delays &gt; 3 hours.
            </div>
            {!delayTriggered ? (
              <button
                type="button"
                onClick={() => setDelayTriggered(true)}
                className="w-full py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-[12px] font-bold text-white flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Zap size={14} className="text-aqua-light" /> Simulate 3h+ delay payout
              </button>
            ) : (
              <div className="rounded-2xl bg-aqua/20 border border-aqua/40 px-3.5 py-2.5 text-[12px] font-bold text-aqua-light">
                ₹500 sent to rohan@okaxis automatically (Simulated parametric trigger).
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* Parametric auto-payout explainer card */}
      <GlassCard className="space-y-2.5 mb-4">
        <p className="text-[12.5px] font-extrabold text-ink text-center">
          How automatic delay cover works
        </p>
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 text-center">
          <div className="rounded-2xl bg-[#FFF3DC] py-3 px-2">
            <p className="num text-[17px] font-extrabold text-[#9A6208]">&gt; 3 hrs</p>
            <p className="text-[11px] font-bold text-[#9A6208]/80 mt-0.5">trip delay</p>
          </div>
          <div className="flex flex-col items-center text-muted">
            <ArrowRight size={14} />
            <span className="text-[10px] font-bold">auto</span>
          </div>
          <div className="rounded-2xl bg-[#E2F7EF] py-3 px-2">
            <p className="num text-[17px] font-extrabold text-[#0B7A55]">₹500</p>
            <p className="text-[11px] font-bold text-[#0B7A55]/80 mt-0.5">to your UPI</p>
          </div>
        </div>

        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          <Chip variant="fine" sm>
            No claim form
          </Chip>
          <Chip variant="fine" sm>
            Clause 2.1 · p.3
          </Chip>
          <Chip variant="amb" sm>
            Sample terms
          </Chip>
        </div>
      </GlassCard>
    </PhoneShell>
  );
}

export default function UpiSuccessTripCoverPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-paper" />}>
      <PaySuccessInner />
    </Suspense>
  );
}
