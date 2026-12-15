"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Plane, Zap } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { SimulatedBadge } from "@/components/ui/Badges";

export default function UpiSuccessTripCoverPage() {
  const [protectedTrip, setProtectedTrip] = useState(false);
  const [delayTriggered, setDelayTriggered] = useState(false);

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link href="/" className="block">
          <Button variant="sec">Back to Insuro Home</Button>
        </Link>
      }
    >
      <ScreenHeader
        title="Payment Status"
        backHref="/superapp"
        right={<SimulatedBadge label="Paid via UPI · simulated" />}
      />

      {/* Payment success card */}
      <GlassCard className="mb-3.5 text-center py-5">
        <div className="w-14 h-14 rounded-full bg-ben-bg text-ben-fg flex items-center justify-center mx-auto mb-2.5">
          <CheckCircle2 size={30} />
        </div>
        <p className="num text-[28px] font-extrabold text-ink">₹1,840</p>
        <p className="text-[13px] font-bold text-ink-2 mt-0.5">
          Paid to Orange Tours &amp; Travels
        </p>
        <p className="text-[11.5px] text-muted mt-1">
          Warangal → Hyderabad · 18 Dec 2026
        </p>
      </GlassCard>

      {/* Moment-of-need ₹19 offer */}
      <div className="rounded-[24px] p-4 bg-gradient-to-br from-[#0A0F2C] to-[#18225E] text-white shadow-xl space-y-3 mb-3.5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-2xl bg-aqua/20 text-aqua-light flex items-center justify-center shrink-0">
              <Plane size={20} />
            </div>
            <div>
              <Chip variant="ok" dark sm>
                Moment-of-need cover
              </Chip>
              <h2 className="text-[16px] font-extrabold mt-1">
                Protect your 18 Dec trip for ₹19
              </h2>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center bg-white/[0.07] rounded-2xl p-2.5 text-[11px]">
          <div>
            <p className="text-white/65">Delay &gt; 3h</p>
            <p className="num font-extrabold text-aqua-light text-[13px]">₹500 auto</p>
          </div>
          <div>
            <p className="text-white/65">Cancellation</p>
            <p className="num font-extrabold text-white text-[13px]">₹2,000</p>
          </div>
          <div>
            <p className="text-white/65">Lost bag</p>
            <p className="num font-extrabold text-white text-[13px]">₹5,000</p>
          </div>
        </div>

        {!protectedTrip ? (
          <Button variant="aqua" onClick={() => setProtectedTrip(true)}>
            Add ₹19 trip cover (Simulated)
          </Button>
        ) : (
          <div className="space-y-2.5">
            <div className="rounded-2xl bg-ok/20 border border-ok/35 px-3.5 py-2.5 text-[12.5px] font-bold text-[#6EE7BE]">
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
              <div className="rounded-2xl bg-aqua/20 border border-aqua/40 px-3.5 py-2.5 text-[12.5px] font-bold text-aqua-light">
                ₹500 sent to rohan@okaxis automatically (Simulated parametric trigger).
              </div>
            )}
          </div>
        )}
      </div>
    </PhoneShell>
  );
}
