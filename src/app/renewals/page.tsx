"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AlertTriangle, Pause, Play, XCircle } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { SimulatedBadge } from "@/components/ui/Badges";
import { DEMO_MANDATE } from "@/lib/demo/seedData";
import { formatINR } from "@/lib/format";

export default function AutoPayRenewalsPage() {
  const [status, setStatus] = useState<"active" | "paused" | "cancelled">(DEMO_MANDATE.status);

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link href="/compare?ids=family-floater-care,optima-secure-5l,arogya-plus-5l" className="block">
          <Button variant="aqua">Switch to a better plan</Button>
        </Link>
      }
    >
      <ScreenHeader
        title="AutoPay Renewals"
        subtitle="UPI AutoPay Mandate"
        backHref="/"
        right={<SimulatedBadge />}
      />

      {/* Red-flag re-check alert */}
      <div className="rounded-[24px] p-4 bg-[#FFECEE] border border-[#FFD3D6] mb-3.5 space-y-2">
        <div className="flex items-center gap-2 text-[#C2323A] font-extrabold text-[14px]">
          <AlertTriangle size={18} />
          <span>{DEMO_MANDATE.recheck.headline}</span>
        </div>
        <p className="text-[12.5px] text-[#8F2128] leading-snug">
          {DEMO_MANDATE.recheck.detail}
        </p>
      </div>

      {/* Mandate Card */}
      <GlassCard className="mb-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[14.5px] font-extrabold text-ink">{DEMO_MANDATE.policy_name}</p>
            <p className="text-[11.5px] text-muted">{DEMO_MANDATE.masked_id}</p>
          </div>
          <Chip
            variant={status === "active" ? "ben" : status === "paused" ? "amb" : "red"}
            sm
          >
            {status.toUpperCase()}
          </Chip>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-line text-center">
          <div>
            <p className="text-[10.5px] text-muted font-bold">Amount</p>
            <p className="num text-[14px] font-extrabold text-ink">
              {formatINR(DEMO_MANDATE.amount)}
            </p>
          </div>
          <div>
            <p className="text-[10.5px] text-muted font-bold">Max cap</p>
            <p className="num text-[14px] font-extrabold text-ink">
              {formatINR(DEMO_MANDATE.max_amount)}
            </p>
          </div>
          <div>
            <p className="text-[10.5px] text-muted font-bold">Next debit</p>
            <p className="text-[12.5px] font-extrabold text-ink">{DEMO_MANDATE.next_debit}</p>
          </div>
        </div>

        <div className="flex gap-2 pt-1">
          <button
            type="button"
            onClick={() => setStatus(status === "paused" ? "active" : "paused")}
            className="flex-1 h-10 rounded-xl bg-[#FFF3DC] text-[#9A6208] font-bold text-[12.5px] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            {status === "paused" ? <Play size={14} /> : <Pause size={14} />}
            {status === "paused" ? "Resume" : "Pause"}
          </button>
          <button
            type="button"
            onClick={() => setStatus("cancelled")}
            className="flex-1 h-10 rounded-xl bg-[#FFECEE] text-[#C2323A] font-bold text-[12.5px] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <XCircle size={14} /> Cancel (no calls)
          </button>
        </div>
      </GlassCard>

      {/* Debit history */}
      <GlassCard className="space-y-2.5">
        <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
          Debit History (Simulated)
        </p>
        {DEMO_MANDATE.debit_history.map((d) => (
          <div
            key={d.date}
            className="flex items-center justify-between text-[12.5px] py-1.5 border-b last:border-b-0 border-line"
          >
            <span className="font-bold text-ink">{d.date}</span>
            <span className="num font-extrabold text-ink">{formatINR(d.amount)}</span>
          </div>
        ))}
      </GlassCard>
    </PhoneShell>
  );
}
