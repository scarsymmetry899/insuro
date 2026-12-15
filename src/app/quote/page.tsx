"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Mic, Lock, PhoneOff, Send } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { formatINR } from "@/lib/format";

export default function VoiceQuotePage() {
  const [lang, setLang] = useState<"hi" | "te" | "en">("hi");
  const [listening, setListening] = useState(false);
  const [prompt, setPrompt] = useState(
    "मुझे परिवार के लिए ₹5 लाख का हेल्थ प्लान चाहिए, जिसमें रूम रेंट की सीमा न हो"
  );
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  const base = 13898;
  const gst = 2502;
  const total = base + gst;

  return (
    <PhoneShell
      theme="dark"
      bottomCta={
        <Link href="/pay/success" className="block">
          <Button variant="aqua">
            <span className="hi">आगे बढ़ें ·</span> {formatINR(total)}
          </Button>
        </Link>
      }
    >
      <ScreenHeader
        dark
        title="Voice Quote"
        subtitle="Speak in your language"
        backHref="/"
        right={
          <Chip variant="ok" dark sm icon={<PhoneOff size={11} />}>
            No calls
          </Chip>
        }
      />

      {/* Language chips */}
      <div className="flex items-center gap-2 mb-3">
        {(
          [
            { id: "hi", label: "हिन्दी" },
            { id: "te", label: "తెలుగు" },
            { id: "en", label: "English" },
          ] as const
        ).map((l) => (
          <button
            key={l.id}
            type="button"
            onClick={() => setLang(l.id)}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold cursor-pointer ${
              lang === l.id
                ? "bg-aqua text-[#04141A]"
                : "bg-white/10 text-white/75"
            }`}
          >
            {l.label}
          </button>
        ))}
      </div>

      {/* Voice Orb */}
      <GlassCard dark className="mb-3.5 text-center py-5">
        <button
          type="button"
          onClick={() => setListening((v) => !v)}
          aria-label="Toggle voice input"
          className={`mx-auto w-20 h-20 rounded-full flex items-center justify-center transition-transform active:scale-95 cursor-pointer ${
            listening ? "animate-pulse scale-105" : ""
          }`}
          style={{
            background: "linear-gradient(135deg, #7DF0E1 0%, #4B5BFF 65%, #3B49E6 100%)",
            boxShadow: "0 0 40px rgba(67, 227, 208, 0.45)",
          }}
        >
          <Mic size={30} className="text-white" />
        </button>
        <p className="text-[12px] font-bold text-aqua-light mt-3">
          {listening ? "Listening..." : "Tap mic or edit below"}
        </p>

        <div className="mt-3 flex items-center gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="flex-1 h-10 rounded-xl bg-white/10 border border-white/15 px-3 text-[12.5px] text-white focus:outline-none focus:border-aqua hi"
          />
          <button
            type="button"
            className="w-10 h-10 rounded-xl bg-indigo flex items-center justify-center text-white shrink-0 cursor-pointer"
            aria-label="Update quote"
          >
            <Send size={15} />
          </button>
        </div>
      </GlassCard>

      {/* Recommended Plan */}
      <GlassCard dark className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <Chip variant="ok" dark sm icon={<Lock size={11} />}>
            <span className="num">Price locked {mm}:{ss}</span>
          </Chip>
          <span className="text-[11px] text-white/60">No phone number needed</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold text-aqua-light uppercase tracking-wider">
              Best real-value match
            </p>
            <h2 className="text-[17px] font-extrabold text-white">Optima Secure · ₹5L</h2>
            <p className="text-[12px] text-white/70 mt-0.5 hi">
              कोई रूम रेंट सीमा नहीं · कंज्यूमेबल्स कवर
            </p>
          </div>
          <ScoreRing score={88} size={56} strokeWidth={5} dark />
        </div>

        <div className="rounded-2xl bg-white/[0.06] border border-white/10 p-3 space-y-1.5 text-[12.5px]">
          <div className="flex justify-between text-white/75">
            <span>Base premium (1 yr)</span>
            <span className="num font-bold text-white">{formatINR(base)}</span>
          </div>
          <div className="flex justify-between text-white/75">
            <span>GST (18%)</span>
            <span className="num font-bold text-white">{formatINR(gst)}</span>
          </div>
          <div className="border-t border-white/10 pt-1.5 flex justify-between font-extrabold text-[14px]">
            <span className="text-white">Final locked price</span>
            <span className="num text-aqua-light">{formatINR(total)}</span>
          </div>
        </div>
      </GlassCard>
    </PhoneShell>
  );
}
