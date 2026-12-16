"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  SlidersHorizontal,
  Zap,
  Lock,
  QrCode,
  Banknote,
  Volume2,
  Check,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { HeroCard, GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { SampleBadge } from "@/components/ui/Badges";
import { speakWithProvider } from "@/lib/voice/provider";
import { formatINR } from "@/lib/format";

const COVERS = [
  {
    id: "fire",
    label: "Fire & stock damage",
    desc: "Up to ₹5L inventory",
    price: 118,
    icon: Zap,
  },
  {
    id: "burglary",
    label: "Burglary",
    desc: "Shop break-in cover",
    price: 94,
    icon: Lock,
  },
  {
    id: "upi_fraud",
    label: "UPI fraud protection",
    desc: "Fake QR / chargeback",
    price: 58,
    icon: QrCode,
  },
  {
    id: "cash",
    label: "Cash in counter",
    desc: "Up to ₹50,000 daily",
    price: 42,
    icon: Banknote,
  },
];

export default function ShopShieldPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<Record<string, boolean>>({
    fire: true,
    burglary: true,
    upi_fraud: true,
    cash: false,
  });
  const [saved, setSaved] = useState(false);
  const [showQuickControls, setShowQuickControls] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  const monthly = COVERS.reduce((sum, c) => sum + (selected[c.id] ? c.price : 0), 0);
  const daily = monthly > 0 ? Math.max(1, Math.round(monthly / 30)) : 0;

  const playSoundbox = () => {
    setSaved(true);
    setSpeaking(true);
    void Promise.resolve(
      speakWithProvider(
        `మీ షాప్ బీమా ఈ నెల చెల్లింపు పూర్తయింది. ${monthly} రూపాయలు చెల్లించబడింది.`,
        "te"
      )
    ).finally(() => {
      setTimeout(() => setSpeaking(false), 3000);
    });
  };

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Button variant="pri" onClick={playSoundbox}>
          <Check size={17} strokeWidth={2.6} />{" "}
          {saved ? `Cover updated · ₹${daily}/day` : "Update my cover"}
        </Button>
      }
    >
      {/* Dark curved header matching 15_shop_shield */}
      <div
        className="-mx-5 -mt-2 px-5 pt-4 pb-8 rounded-b-[36px] text-white"
        style={{
          background:
            "radial-gradient(80% 80% at 85% 0%, rgba(91,104,255,.75), transparent 60%), radial-gradient(60% 60% at 0% 40%, rgba(67,227,208,.28), transparent 65%), linear-gradient(170deg, #0A0F2C, #121A4A 70%, #18225E)",
        }}
      >
        <header className="flex items-center justify-between gap-3 pb-3.5">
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
              Shop Shield
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              Micro cover for your shop
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowQuickControls((v) => !v)}
            aria-label="Quick cover presets"
            aria-expanded={showQuickControls}
            className={`w-10 h-10 rounded-[14px] border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              showQuickControls
                ? "bg-aqua/20 border-aqua/45 text-aqua-light"
                : "bg-white/10 border-white/15 text-white hover:bg-white/15"
            }`}
          >
            <SlidersHorizontal size={17} />
          </button>
        </header>

        {showQuickControls ? (
          <div className="mb-3 flex items-center justify-between gap-2 px-3 py-2 rounded-2xl bg-white/10 border border-white/15 text-[11.5px]">
            <span className="font-semibold text-white/80">Quick presets:</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  setSelected({ fire: true, burglary: true, upi_fraud: true, cash: true });
                  setSaved(false);
                }}
                className="px-2.5 py-1 rounded-full bg-aqua/20 text-aqua-light font-bold cursor-pointer hover:bg-aqua/30"
              >
                All on
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelected({ fire: true, burglary: true, upi_fraud: true, cash: false });
                  setSaved(false);
                }}
                className="px-2.5 py-1 rounded-full bg-white/15 text-white font-bold cursor-pointer hover:bg-white/25"
              >
                Recommended
              </button>
            </div>
          </div>
        ) : null}

        {/* Merchant profile card */}
        <div className="glass-dark p-3.5 rounded-[22px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/3d/shop.png"
              alt="Shop"
              className="w-12 h-12 rounded-2xl object-contain bg-white/10 p-1 shrink-0"
            />
            <div className="min-w-0">
              <h2 className="text-[15px] font-extrabold text-white truncate">
                Sample Kirana Store
              </h2>
              <div className="flex items-center gap-1.5 mt-1 flex-wrap">
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10.5px] font-bold text-white/80">
                  Mid-size town
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10.5px] font-bold text-white/80">
                  3 staff
                </span>
              </div>
            </div>
          </div>
          <Chip variant="ben" dark sm>
            Active
          </Chip>
        </div>
      </div>

      {/* Consistent R3 spacing: 12px gaps (space-y-3), 16px card padding */}
      <div className="-mt-4 space-y-3 mb-4">
        {/* Toggles grouped card */}
        <GlassCard className="p-0 px-4 divide-y divide-line">
          {COVERS.map((c) => {
            const on = Boolean(selected[c.id]);
            const Icon = c.icon;
            return (
              <div
                key={c.id}
                onClick={() => {
                  setSelected((prev) => ({ ...prev, [c.id]: !on }));
                  setSaved(false);
                }}
                className="flex items-center justify-between gap-3 py-3.5 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      on ? "bg-[#EEF0FF] text-indigo-600" : "bg-paper text-muted"
                    }`}
                  >
                    <Icon size={17} />
                  </div>
                  <div className="min-w-0">
                    <p
                      className={`text-[14px] font-extrabold truncate ${
                        on ? "text-ink" : "text-muted"
                      }`}
                    >
                      {c.label}
                    </p>
                    <p className="text-[11px] text-muted truncate">
                      {c.desc} · {formatINR(c.price)}/mo
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={on}
                  aria-label={`Toggle ${c.label}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelected((prev) => ({ ...prev, [c.id]: !on }));
                    setSaved(false);
                  }}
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
              </div>
            );
          })}
        </GlassCard>

        {/* Daily settlement grid card */}
        <GlassCard className="flex items-center justify-between gap-3">
          <div className="space-y-1.5">
            <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-ink">
              Auto-deducted from daily UPI sales
            </p>
            <p className="num text-[32px] font-extrabold text-ink leading-none">
              ₹{daily}{" "}
              <span className="text-[13px] font-semibold text-muted">/ day</span>
            </p>
            <p className="text-[11px] text-muted">
              Small daily deduction — no big yearly bill
            </p>
            <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
              <Chip variant="soft" sm>
                {formatINR(monthly)} / month
              </Chip>
              <SampleBadge label="Sample price" />
            </div>
          </div>

          {/* 7x4 daily deduction visual grid */}
          <div className="grid grid-cols-7 gap-1 shrink-0" aria-hidden="true">
            {Array.from({ length: 28 }).map((_, i) => (
              <span
                key={i}
                className={`w-2.5 h-2.5 rounded-[3px] ${
                  monthly > 0 ? "bg-aqua-600/85" : "bg-line"
                }`}
              />
            ))}
          </div>
        </GlassCard>

        {/* Telugu Soundbox dark card */}
        <HeroCard className="space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={playSoundbox}
                aria-label="Play Telugu Soundbox announcement"
                className={`w-8 h-8 rounded-xl flex items-center justify-center cursor-pointer transition-colors ${
                  speaking
                    ? "bg-aqua text-[#04141A] animate-pulse"
                    : "bg-aqua/20 text-aqua-light hover:bg-aqua/30"
                }`}
              >
                <Volume2 size={16} />
              </button>
              <span className="text-[13px] font-extrabold text-white">
                {speaking ? "Soundbox playing..." : "Soundbox says"}
              </span>
            </div>
            <span className="te px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[11px] font-bold text-white/85">
              తెలుగు
            </span>
          </div>

          <p className="te text-[14.5px] font-extrabold text-white leading-relaxed">
            {saved
              ? `మీ షాప్ బీమా ఈ నెల చెల్లింపు పూర్తయింది. ₹${monthly} చెల్లించబడింది.`
              : `మీ షాప్ బీమా యాక్టివ్‌లో ఉంది. రోజువారీ సెటిల్మెంట్ నుండి ₹${daily} చెల్లించబడుతుంది.`}
          </p>

          <div className="flex items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1" aria-hidden="true">
              {[8, 14, 10, 18, 22, 16, 24, 18, 12, 16, 10, 8].map((h, i) => (
                <span
                  key={i}
                  className="w-1 rounded-full bg-aqua-light/85"
                  style={{ height: `${h}px` }}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-white/60">
              Voice confirmation after daily UPI settlement · simulated
            </span>
          </div>
        </HeroCard>
      </div>
    </PhoneShell>
  );
}
