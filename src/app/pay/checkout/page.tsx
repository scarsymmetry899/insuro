"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Plane,
  Bus,
  Shield,
  Clock,
  Briefcase,
  X,
  ArrowRight,
  Lock,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { LogoMark } from "@/components/ui/Logo";
import { SimulatedBadge, DisclaimerNote } from "@/components/ui/Badges";
import { formatINR } from "@/lib/format";

const TRIP_OPTIONS = {
  bus: {
    label: "Bus",
    operator: "Sample Travels · AC Sleeper",
    route: "Warangal → Hyderabad",
    date: "18 Dec 2026 · 08:30 PM",
    fare: 1240,
  },
  flight: {
    label: "Flight",
    operator: "Sample Air · Economy",
    route: "HYD → BLR",
    date: "18 Dec 2026 · 07:15 AM",
    fare: 4280,
  },
} as const;

const COVER_PRICE = 49;

export default function TripCheckoutPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"bus" | "flight">("bus");
  const [tripCover, setTripCover] = useState(true);

  const trip = TRIP_OPTIONS[mode];
  const total = trip.fare + (tripCover ? COVER_PRICE : 0);

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="space-y-1.5">
          <Link
            href={`/pay/success?tripCover=${tripCover ? "1" : "0"}&amount=${total}&coverPrice=${COVER_PRICE}`}
            className="block"
          >
            <Button variant="pri">
              Pay {formatINR(total)} via UPI (Simulated) <ArrowRight size={17} />
            </Button>
          </Link>
          <p className="text-center text-[11px] font-semibold text-muted flex items-center justify-center gap-1">
            <Lock size={11} /> Simulated checkout · No real payment
          </p>
        </div>
      }
    >
      {/* Dark curved header */}
      <div
        className="-mx-5 -mt-2 px-5 pt-4 pb-8 rounded-b-[36px] text-white"
        style={{
          background:
            "radial-gradient(80% 80% at 85% 0%, rgba(91,104,255,.75), transparent 60%), radial-gradient(60% 60% at 0% 40%, rgba(67,227,208,.28), transparent 65%), linear-gradient(170deg, #0A0F2C, #121A4A 70%, #18225E)",
        }}
      >
        <header className="flex items-center justify-between gap-3 pb-3">
          <button
            type="button"
            onClick={() => router.push("/superapp")}
            aria-label="Go back"
            className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>
          <div className="text-center min-w-0 flex-1">
            <h1 className="text-[17px] font-extrabold tracking-[-0.02em] text-white truncate">
              Trip Checkout
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              Sample super-app · simulated
            </p>
          </div>
          <SimulatedBadge dark label="Simulated" />
        </header>

        {/* Mode switcher: Bus vs Flight */}
        <div className="grid grid-cols-2 gap-2 mt-1">
          <button
            type="button"
            onClick={() => setMode("bus")}
            className={`py-2 px-3 rounded-2xl text-[12.5px] font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              mode === "bus"
                ? "bg-white text-ink shadow-sm"
                : "bg-white/10 text-white/75 border border-white/15"
            }`}
          >
            <Bus size={15} /> Bus ticket
          </button>
          <button
            type="button"
            onClick={() => setMode("flight")}
            className={`py-2 px-3 rounded-2xl text-[12.5px] font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              mode === "flight"
                ? "bg-white text-ink shadow-sm"
                : "bg-white/10 text-white/75 border border-white/15"
            }`}
          >
            <Plane size={15} /> Flight ticket
          </button>
        </div>
      </div>

      <div className="-mt-4 space-y-3 mb-4">
        {/* Trip summary card */}
        <GlassCard className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-wider text-indigo-600">
                {trip.label} booking · sample
              </p>
              <h2 className="text-[16px] font-extrabold text-ink mt-0.5">{trip.route}</h2>
              <p className="text-[12px] text-muted mt-0.5">
                {trip.operator} · {trip.date}
              </p>
            </div>
            <p className="num text-[20px] font-extrabold text-ink shrink-0">
              {formatINR(trip.fare)}
            </p>
          </div>
        </GlassCard>

        {/* ₹49 Trip-protection toggle card */}
        <div
          onClick={() => setTripCover((v) => !v)}
          className={`rounded-[24px] p-4 text-white shadow-[0_20px_40px_-20px_rgba(10,15,44,0.7)] border space-y-3 cursor-pointer transition-all ${
            tripCover ? "border-aqua/45" : "border-white/12 opacity-90"
          }`}
          style={{
            background:
              "radial-gradient(90% 80% at 90% 10%, rgba(91,104,255,.45), transparent 60%), linear-gradient(165deg, #0D1438, #141E52)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <LogoMark size={24} />
              <span className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-aqua-light">
                Insuro Trip Protection
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <Chip variant={tripCover ? "ok" : "fine"} dark sm>
                {tripCover ? "Added" : "Off"}
              </Chip>
              <Chip variant="ben" dark sm>
                Concept
              </Chip>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <h3 className="text-[16px] font-extrabold text-white leading-snug">
                Add trip cover for {formatINR(COVER_PRICE)}
              </h3>
              <p className="text-[11.5px] text-white/75 mt-0.5">
                Automatic UPI payout if delayed &gt; 3 hrs — no claim form needed
              </p>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={tripCover}
              aria-label="Toggle ₹49 trip protection"
              onClick={(e) => {
                e.stopPropagation();
                setTripCover((v) => !v);
              }}
              className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                tripCover ? "bg-aqua-600" : "bg-white/20"
              }`}
            >
              <div
                className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                  tripCover ? "translate-x-5" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-1">
            <div className="rounded-xl bg-white/[0.07] border border-white/10 p-2 text-center">
              <Clock size={14} className="mx-auto text-aqua-light mb-1" />
              <p className="text-[10.5px] font-bold text-white">Delay &gt;3h: ₹500</p>
            </div>
            <div className="rounded-xl bg-white/[0.07] border border-white/10 p-2 text-center">
              <X size={14} className="mx-auto text-aqua-light mb-1" />
              <p className="text-[10.5px] font-bold text-white">Cancel: ₹2,000</p>
            </div>
            <div className="rounded-xl bg-white/[0.07] border border-white/10 p-2 text-center">
              <Briefcase size={14} className="mx-auto text-aqua-light mb-1" />
              <p className="text-[10.5px] font-bold text-white">Lost bag: ₹5,000</p>
            </div>
          </div>
        </div>

        {/* Fare breakdown */}
        <GlassCard className="space-y-2">
          <div className="flex items-center justify-between text-[13px] text-ink-2">
            <span>{trip.label} base fare</span>
            <span className="num font-bold text-ink">{formatINR(trip.fare)}</span>
          </div>
          <div className="flex items-center justify-between text-[13px] text-ink-2">
            <span className="inline-flex items-center gap-1.5">
              <Shield size={13} className="text-indigo-600" />
              Insuro trip cover (incl. GST)
            </span>
            <span
              className={`num font-bold ${
                tripCover ? "text-[#0B7A55]" : "text-muted line-through"
              }`}
            >
              {formatINR(COVER_PRICE)}
            </span>
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-line">
            <span className="text-[14px] font-extrabold text-ink">Total payable</span>
            <span className="num text-[18px] font-extrabold text-ink">
              {formatINR(total)}
            </span>
          </div>
        </GlassCard>

        <DisclaimerNote text="Simulated super-app checkout. No real payment or policy issuance." />
      </div>
    </PhoneShell>
  );
}
