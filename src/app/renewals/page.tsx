"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Bell,
  Flag,
  Pause,
  Play,
  X,
  RefreshCw,
  Heart,
  Store,
  Check,
  ScanLine,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { SimulatedBadge } from "@/components/ui/Badges";
import { DEMO_MANDATE } from "@/lib/demo/seedData";
import { formatINR } from "@/lib/format";

export default function AutoPayRenewalsPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"active" | "paused" | "cancelled">(DEMO_MANDATE.status);
  const [alertOn, setAlertOn] = useState(true);
  const [showCountdownInfo, setShowCountdownInfo] = useState(false);

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setStatus(status === "paused" ? "active" : "paused")}
            className="h-14 px-5 rounded-[18px] bg-white border border-[#E1E5F2] shadow-[0_6px_16px_-10px_rgba(18,26,80,0.3)] flex items-center justify-center gap-1.5 text-[14px] font-extrabold text-ink hover:bg-paper transition-colors cursor-pointer shrink-0"
          >
            {status === "paused" ? <Play size={15} /> : <Pause size={15} />}
            <span>{status === "paused" ? "Resume" : "Pause"}</span>
          </button>
          <Link
            href="/compare?ids=family-floater-care,optima-secure-5l,arogya-plus-5l"
            className="flex-1 block"
          >
            <Button variant="pri">
              Review &amp; renew · {formatINR(DEMO_MANDATE.amount)}
            </Button>
          </Link>
        </div>
      }
    >
      {/* Dark curved header matching 14_autopay_renewal_recheck */}
      <div
        className="-mx-5 -mt-2 px-5 pt-4 pb-20 rounded-b-[36px] text-white"
        style={{
          background:
            "radial-gradient(80% 80% at 85% 0%, rgba(91,104,255,.75), transparent 60%), radial-gradient(60% 60% at 0% 40%, rgba(67,227,208,.28), transparent 65%), linear-gradient(170deg, #0A0F2C, #121A4A 70%, #18225E)",
        }}
      >
        <header className="flex items-center justify-between gap-3">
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
              Renewals
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              Automatic yearly renewal · sample
            </p>
          </div>
          <button
            type="button"
            onClick={() => setAlertOn((v) => !v)}
            aria-label={alertOn ? "Turn off renewal alert" : "Turn on renewal alert"}
            aria-pressed={alertOn}
            className={`w-10 h-10 rounded-[14px] border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              alertOn
                ? "bg-aqua/20 border-aqua/45 text-aqua-light"
                : "bg-white/10 border-white/15 text-white/60 hover:text-white"
            }`}
          >
            <Bell size={18} />
          </button>
        </header>
      </div>

      <div className="-mt-16 space-y-3 mb-4">
        {/* Hero UPI AutoPay mandate card */}
        <div
          className="rounded-[26px] p-4 text-white shadow-[0_22px_44px_-20px_rgba(10,15,44,0.7)] border border-white/15"
          style={{
            background:
              "radial-gradient(85% 90% at 95% 15%, rgba(91,104,255,.6), transparent 60%), linear-gradient(155deg, #162058, #0D1438)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <LogoMark size={26} />
              <span className="text-[13.5px] font-extrabold text-white">UPI AutoPay</span>
            </div>
            <div className="flex items-center gap-1.5">
              <SimulatedBadge dark label="Simulated" />
              <Chip
                variant={status === "active" ? "ben" : status === "paused" ? "amb" : "red"}
                dark
                sm
              >
                {status.toUpperCase()}
              </Chip>
            </div>
          </div>

          <div className="mt-3">
            <p className="num text-[34px] font-extrabold text-white leading-none">
              {formatINR(DEMO_MANDATE.amount)}{" "}
              <span className="text-[14px] font-semibold text-white/65">/ year</span>
            </p>
            <p className="text-[12px] font-semibold text-white/75 mt-1.5 truncate">
              {DEMO_MANDATE.policy_name}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-white/15">
            <div>
              <p className="text-[9.5px] font-extrabold uppercase tracking-wider text-white/55">
                Next debit
              </p>
              <p className="text-[12.5px] font-extrabold text-white mt-0.5">
                {DEMO_MANDATE.next_debit}
              </p>
            </div>
            <div>
              <p className="text-[9.5px] font-extrabold uppercase tracking-wider text-white/55">
                Max amount
              </p>
              <p className="num text-[12.5px] font-extrabold text-white mt-0.5">
                {formatINR(DEMO_MANDATE.max_amount)}
              </p>
            </div>
            <div>
              <p className="text-[9.5px] font-extrabold uppercase tracking-wider text-white/55">
                AutoPay ID
              </p>
              <p className="num text-[12.5px] font-extrabold text-white mt-0.5 truncate">
                {DEMO_MANDATE.masked_id}
              </p>
            </div>
          </div>
          {status !== "active" ? (
            <div className="mt-3 pt-2.5 border-t border-white/15 flex items-center justify-between gap-2 text-[11.5px]">
              <span className="font-bold text-[#FFCB73]">
                {status === "paused"
                  ? "AutoPay paused — no money will be debited until you resume."
                  : "AutoPay cancelled (Simulated) — no automatic renewal."}
              </span>
              {status === "cancelled" ? (
                <button
                  type="button"
                  onClick={() => setStatus("active")}
                  className="px-2.5 py-1 rounded-full bg-white/15 text-white font-extrabold shrink-0 cursor-pointer hover:bg-white/25"
                >
                  Restore
                </button>
              ) : null}
            </div>
          ) : null}
        </div>

        {/* Renewal countdown banner */}
        <GlassCard className="bg-gradient-to-r from-[#FFF7E6] to-[#FFF2D4] border-[#F8E1B0] py-3 space-y-2">
          <button
            type="button"
            onClick={() => setShowCountdownInfo((v) => !v)}
            className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="relative shrink-0">
                <ScoreRing score={85} size={48} strokeWidth={4.5} />
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFF5DF] rounded-full m-1.5">
                  <span className="num text-[14px] font-extrabold text-[#9A6208] leading-none">
                    6
                  </span>
                  <span className="text-[7px] font-extrabold text-[#9A6208] uppercase">DAYS</span>
                </div>
              </div>
              <div className="min-w-0">
                <p className="text-[14px] font-extrabold text-ink">Renewal in 6 days</p>
                <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                  <Chip variant={alertOn ? "amb" : "fine"} sm icon={<Bell size={10} />}>
                    {alertOn ? "Alert on" : "Alert off"}
                  </Chip>
                  <Chip variant="fine" sm>
                    Pause anytime
                  </Chip>
                </div>
              </div>
            </div>
            <ChevronRight
              size={18}
              className={`text-[#9A6208] shrink-0 transition-transform ${
                showCountdownInfo ? "rotate-90" : ""
              }`}
            />
          </button>
          {showCountdownInfo ? (
            <p className="text-[11.5px] font-semibold text-[#7A4D05] pt-1 border-t border-[#F8E1B0]">
              {formatINR(DEMO_MANDATE.amount)} will auto-debit via UPI on {DEMO_MANDATE.next_debit} unless you pause, cancel, or switch plans.
            </p>
          ) : null}
        </GlassCard>

        {/* Red-flag re-check card */}
        <GlassCard className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-[15.5px] font-extrabold text-ink">Red-flag re-check</h2>
              <p className="text-[11px] text-muted">
                Policy wording re-checked today before auto-debit
              </p>
            </div>
            <Chip variant="ben" sm icon={<ScanLine size={11} />}>
              Done today
            </Chip>
          </div>

          <Link
            href="/policy/family-floater-care"
            className="block rounded-[18px] p-3 bg-[#FFF1F2] border border-[#FFD3D6]"
          >
            <div className="flex items-center justify-between gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white text-[#C2323A] flex items-center justify-center shrink-0">
                <Flag size={16} strokeWidth={2.2} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[13px] font-extrabold text-ink truncate">
                  {DEMO_MANDATE.recheck.headline}
                </p>
                <p className="text-[11px] text-[#8F2128] line-clamp-1 mt-0.5">
                  {DEMO_MANDATE.recheck.detail}
                </p>
              </div>
              <ChevronRight size={16} className="text-[#C2323A] shrink-0" />
            </div>
          </Link>

          <div className="flex items-center justify-between gap-2 pt-0.5">
            <div className="flex items-center gap-1.5">
              <Chip variant="ben" sm icon={<Check size={10} />}>
                12 unchanged
              </Chip>
              <Chip variant="fine" sm>
                3 fine print
              </Chip>
            </div>
            <Link
              href="/policy/family-floater-care"
              className="text-[11.5px] font-extrabold text-indigo-600 hover:underline"
            >
              See full X-ray →
            </Link>
          </div>
        </GlassCard>

        {/* 3 quick mandate actions */}
        <div className="grid grid-cols-3 gap-2.5">
          <button
            type="button"
            onClick={() => setStatus(status === "paused" ? "active" : "paused")}
            className="glass-light rounded-[20px] py-3 px-2 flex flex-col items-center gap-1.5 cursor-pointer hover:bg-white transition-colors"
          >
            <span className="w-9 h-9 rounded-xl bg-[#FFF3DC] text-[#9A6208] flex items-center justify-center">
              {status === "paused" ? <Play size={16} /> : <Pause size={16} />}
            </span>
            <span className="text-[12px] font-extrabold text-ink">
              {status === "paused" ? "Resume" : "Pause"}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setStatus("cancelled")}
            className="glass-light rounded-[20px] py-3 px-2 flex flex-col items-center gap-1.5 cursor-pointer hover:bg-white transition-colors"
          >
            <span className="w-9 h-9 rounded-xl bg-[#FFECEE] text-[#C2323A] flex items-center justify-center">
              <X size={16} />
            </span>
            <span className="text-[12px] font-extrabold text-ink">Cancel</span>
          </button>

          <Link
            href="/compare?ids=family-floater-care,optima-secure-5l,arogya-plus-5l"
            className="glass-light rounded-[20px] py-3 px-2 flex flex-col items-center gap-1.5 hover:bg-white transition-colors"
          >
            <span className="w-9 h-9 rounded-xl bg-[#EEF0FF] text-indigo-600 flex items-center justify-center">
              <RefreshCw size={16} />
            </span>
            <span className="text-[12px] font-extrabold text-ink">Switch plan</span>
          </Link>
        </div>

        {/* Other mandates */}
        <GlassCard className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-[14.5px] font-extrabold text-ink">Other AutoPay policies</h2>
            <Chip variant="fine" sm>
              2 more
            </Chip>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link
              href="/family"
              className="rounded-2xl bg-paper border border-line p-2.5 flex items-center gap-2 hover:bg-white transition-colors"
            >
              <span className="w-8 h-8 rounded-xl bg-[#EEF0FF] text-indigo-600 flex items-center justify-center shrink-0">
                <Heart size={15} />
              </span>
              <div className="min-w-0">
                <p className="text-[12px] font-extrabold text-ink truncate">Family health</p>
                <p className="text-[10.5px] font-bold text-[#0B7A55]">No change</p>
              </div>
            </Link>
            <Link
              href="/merchant/shop-shield"
              className="rounded-2xl bg-paper border border-line p-2.5 flex items-center gap-2 hover:bg-white transition-colors"
            >
              <span className="w-8 h-8 rounded-xl bg-[#EEF0FF] text-indigo-600 flex items-center justify-center shrink-0">
                <Store size={15} />
              </span>
              <div className="min-w-0">
                <p className="text-[12px] font-extrabold text-ink truncate">Shop Shield</p>
                <p className="text-[10.5px] font-bold text-[#0B7A55]">Active</p>
              </div>
            </Link>
          </div>
        </GlassCard>
      </div>
    </PhoneShell>
  );
}
