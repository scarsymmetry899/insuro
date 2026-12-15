"use client";

import React, { useState } from "react";
import { Volume2, BadgeCheck } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { HeroCard, GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { SampleBadge, SimulatedBadge } from "@/components/ui/Badges";
import { formatINR } from "@/lib/format";

const COVERS = [
  { id: "fire", label: "Fire & stock damage", desc: "Up to ₹5L inventory", price: 118 },
  { id: "burglary", label: "Burglary & theft", desc: "Shop break-in cover", price: 94 },
  { id: "upi_fraud", label: "UPI fraud protection", desc: "Fake QR / chargeback", price: 58 },
  { id: "cash", label: "Cash in counter", desc: "Up to ₹50,000 daily", price: 42 },
];

export default function ShopShieldPage() {
  const [selected, setSelected] = useState<Record<string, boolean>>({
    fire: true,
    burglary: true,
    upi_fraud: true,
    cash: true,
  });
  const [saved, setSaved] = useState(false);

  const monthly = COVERS.reduce((sum, c) => sum + (selected[c.id] ? c.price : 0), 0);
  const daily = Math.max(1, Math.round(monthly / 30));

  const playSoundbox = () => {
    setSaved(true);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(
        `షాప్ షీల్డ్ కవర్ అప్‌డేట్ అయింది. నెలవారీ ప్రీమియం ${monthly} రూపాయలు.`
      );
      utter.lang = "te-IN";
      window.speechSynthesis.speak(utter);
    }
  };

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Button variant="pri" onClick={playSoundbox}>
          Update my cover · {formatINR(monthly)}/mo
        </Button>
      }
    >
      <ScreenHeader
        title="Shop Shield"
        subtitle="Merchant protection"
        backHref="/"
        right={<SimulatedBadge label="Soundbox · simulated" />}
      />

      {/* Merchant profile */}
      <HeroCard className="mb-3.5">
        <div className="flex items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2.5">
            <img src="/3d/shop.png" alt="" className="w-11 h-11 object-contain" />
            <div>
              <div className="flex items-center gap-1.5">
                <h2 className="text-[16px] font-extrabold text-white">
                  Sri Sai Kirana (Sample)
                </h2>
                <BadgeCheck size={16} className="text-aqua-light" />
              </div>
              <p className="text-[11.5px] text-white/65">Warangal · Soundbox linked</p>
            </div>
          </div>
          <SampleBadge label="Sample price" dark />
        </div>

        <div className="flex items-baseline justify-between pt-2 border-t border-white/15">
          <div>
            <p className="text-[11px] text-white/60">Paid from daily UPI settlements</p>
            <p className="num text-[26px] font-extrabold text-aqua-light">
              {formatINR(monthly)}
              <span className="text-[13px] text-white/70 font-semibold">/month</span>
            </p>
          </div>
          <span className="num text-[13px] font-bold text-white/85">
            ~₹{daily}/day
          </span>
        </div>
      </HeroCard>

      {/* Cover toggles */}
      <div className="space-y-2.5 mb-3.5">
        {COVERS.map((c) => {
          const on = Boolean(selected[c.id]);
          return (
            <GlassCard
              key={c.id}
              className="flex items-center justify-between gap-3"
              onClick={() => setSelected((prev) => ({ ...prev, [c.id]: !on }))}
            >
              <div>
                <p className="text-[14px] font-extrabold text-ink">{c.label}</p>
                <p className="text-[11.5px] text-muted">
                  {c.desc} · <span className="num font-bold">{formatINR(c.price)}/mo</span>
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={on}
                className={`w-12 h-7 rounded-full p-1 transition-colors shrink-0 cursor-pointer ${
                  on ? "bg-aqua-600" : "bg-line"
                }`}
              >
                <div
                  className={`w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    on ? "translate-x-5" : "translate-x-0"
                  }`}
                />
              </button>
            </GlassCard>
          );
        })}
      </div>

      {/* Soundbox Telugu line */}
      <GlassCard className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-indigo-600">
            Soundbox confirmation (Telugu)
          </p>
          <p className="te text-[13px] font-bold text-ink mt-0.5">
            {saved
              ? "షాప్ షీల్డ్ కవర్ అప్‌డేట్ అయింది!"
              : "షాప్ షీల్డ్ యాక్టివ్ — రోజువారీ సెటిల్మెంట్ నుండి చెల్లింపు."}
          </p>
        </div>
        <button
          type="button"
          onClick={playSoundbox}
          aria-label="Play Telugu Soundbox announcement"
          className="w-10 h-10 rounded-xl bg-[#EEF0FF] text-indigo-600 flex items-center justify-center shrink-0 cursor-pointer"
        >
          <Volume2 size={18} />
        </button>
      </GlassCard>
    </PhoneShell>
  );
}
