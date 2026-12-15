"use client";

import React from "react";
import Link from "next/link";
import { QrCode, Smartphone, Zap, ChevronRight, ShieldAlert, Bike } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { LogoMark } from "@/components/ui/Logo";
import { SampleBadge, SimulatedBadge } from "@/components/ui/Badges";

export default function SuperAppHomePage() {
  return (
    <PhoneShell theme="dark">
      {/* Header */}
      <div className="flex items-center justify-between pt-4 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo to-aqua flex items-center justify-center font-extrabold text-sm text-white">
            R
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-[14px] font-extrabold text-white">Sample super-app</span>
              <SampleBadge dark />
            </div>
            <p className="text-[11px] text-white/60">Warangal · Wallet ₹4,250</p>
          </div>
        </div>
        <SimulatedBadge label="Concept" dark />
      </div>

      {/* Quick UPI actions */}
      <GlassCard dark className="mb-3.5">
        <div className="grid grid-cols-4 gap-2 text-center">
          {[
            { icon: QrCode, label: "Scan & Pay", href: "/pay/success" },
            { icon: Smartphone, label: "To Mobile", href: "/pay/success" },
            { icon: Zap, label: "Bills & Trips", href: "/pay/success" },
            { icon: ShieldAlert, label: "Insuro", href: "/" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex flex-col items-center gap-1.5 py-2 rounded-2xl hover:bg-white/5 transition-colors"
            >
              <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/10 flex items-center justify-center text-aqua-light">
                <item.icon size={20} />
              </div>
              <span className="text-[11px] font-bold text-white/85">{item.label}</span>
            </Link>
          ))}
        </div>
      </GlassCard>

      {/* Insuro Integration Tile */}
      <div className="mb-2 flex items-center justify-between">
        <span className="eyebrow text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-aqua-light">
          Super-app integration (concept)
        </span>
      </div>

      <Link href="/" className="block mb-3.5">
        <div
          className="rounded-[24px] p-4 border border-indigo-400/35 relative overflow-hidden"
          style={{
            background: "linear-gradient(155deg, rgba(75,91,255,0.32), rgba(17,26,66,0.92))",
            boxShadow: "0 18px 36px -16px rgba(75,91,255,0.5)",
          }}
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <LogoMark size={36} />
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-[17px] text-white">
                    insuro<span className="text-aqua">.</span>
                  </span>
                  <Chip variant="warn" dark sm>
                    Score 68/100
                  </Chip>
                </div>
                <p className="text-[12px] text-white/75">
                  Your AI insurance copilot
                </p>
              </div>
            </div>
            <ChevronRight size={18} className="text-white/60 mt-1" />
          </div>

          {/* Cover gap nudge */}
          <div className="rounded-2xl bg-white/10 border border-white/15 p-3 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-warn/20 text-[#FFCB73] flex items-center justify-center shrink-0">
                <Bike size={18} />
              </div>
              <div className="min-w-0">
                <p className="text-[13px] font-extrabold text-white truncate">
                  Bike cover ending in 6 days
                </p>
                <p className="text-[11px] text-white/70 truncate">
                  + No personal accident cover detected
                </p>
              </div>
            </div>
            <span className="shrink-0 px-3 py-1.5 rounded-xl bg-aqua text-[#04141A] text-[11.5px] font-extrabold">
              Fix now
            </span>
          </div>
        </div>
      </Link>

      {/* Secondary entry points */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <Link href="/pay/success">
          <GlassCard dark className="h-full flex flex-col justify-between gap-2">
            <Chip variant="ok" dark sm>
              ₹19 Moment Cover
            </Chip>
            <div>
              <p className="text-[13.5px] font-extrabold text-white">18 Dec Trip</p>
              <p className="text-[11px] text-white/65">UPI checkout demo</p>
            </div>
          </GlassCard>
        </Link>
        <Link href="/merchant/shop-shield">
          <GlassCard dark className="h-full flex flex-col justify-between gap-2">
            <Chip variant="soft" dark sm>
              For Merchants
            </Chip>
            <div>
              <p className="text-[13.5px] font-extrabold text-white">Shop Shield</p>
              <p className="text-[11px] text-white/65">Soundbox settlements</p>
            </div>
          </GlassCard>
        </Link>
      </div>

      <p className="text-[11px] text-center text-white/50">
        Sample super-app screen demonstrating embedded insurance touchpoints.
      </p>
    </PhoneShell>
  );
}
