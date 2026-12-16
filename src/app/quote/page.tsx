"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  Keyboard,
  Loader2,
  Lock,
  Mic,
  PhoneOff,
  Send,
  Sparkles,
  Volume2,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Logo } from "@/components/ui/Logo";
import { speakWithProvider } from "@/lib/voice/provider";
import { formatINR, formatLakhs } from "@/lib/format";

interface QuoteResult {
  recommended: {
    id: string;
    display_name: string;
    default_sum_insured: number;
    insuro_score: number;
    verdict: string;
  };
  pricing: {
    base: number;
    gst: number;
    final_price: number;
  };
  followUp?: string | null;
}

const WAVE_HEIGHTS = [16, 26, 18, 34, 24, 44, 30, 52, 40, 56, 36, 46, 28, 34, 22, 16];

const DEFAULT_PROMPTS: Record<"hi" | "te" | "en", string> = {
  hi: "बिना रूम रेंट लिमिट वाला फैमिली प्लान बताइए",
  te: "రూమ్ రెంట్ పరిమితి లేని ఫ్యామిలీ హెల్త్ ప్లాన్ చెప్పండి",
  en: "Suggest a ₹5L family health plan with no room rent cap",
};

export default function VoiceQuotePage() {
  const [lang, setLang] = useState<"hi" | "te" | "en">("hi");
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [prompt, setPrompt] = useState(DEFAULT_PROMPTS.hi);
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [quote, setQuote] = useState<QuoteResult>({
    recommended: {
      id: "optima-secure-5l",
      display_name: "Optima Secure",
      default_sum_insured: 500000,
      insuro_score: 88,
      verdict: "कोई रूम रेंट सीमा नहीं · कंज्यूमेबल्स कवर",
    },
    pricing: { base: 12000, gst: 2160, final_price: 14160 },
    followUp: null,
  });

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  const handleLangChange = (nextLang: "hi" | "te" | "en") => {
    setLang(nextLang);
    setPrompt(DEFAULT_PROMPTS[nextLang]);
  };

  const handleVoice = () => {
    const SpeechRecognition =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setShowInput(true);
      setError("Voice input not supported in this browser; type below.");
      return;
    }
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec = new (SpeechRecognition as any)();
    rec.lang = lang === "hi" ? "hi-IN" : lang === "te" ? "te-IN" : "en-IN";
    setListening(true);
    setError(null);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (e: any) => {
      const t = e.results?.[0]?.[0]?.transcript ?? "";
      setPrompt(t);
      setListening(false);
      if (t) void handleFetchQuote(t);
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => setListening(false);
    rec.start();
  };

  const handleFetchQuote = async (overrideText?: string) => {
    const text = (overrideText ?? prompt).trim();
    if (!text) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ transcript: text }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not generate quote.");
      } else if (data.recommended && data.pricing) {
        setQuote({
          recommended: data.recommended,
          pricing: data.pricing,
          followUp: data.needs?.follow_up_question ?? null,
        });
        setSecondsLeft(30 * 60);
      }
    } catch {
      setError("Network error while fetching voice quote.");
    } finally {
      setLoading(false);
    }
  };

  const handleSpeak = () => {
    const summary = `${quote.recommended.display_name}, ${formatLakhs(
      quote.recommended.default_sum_insured
    )}. ${quote.recommended.verdict}. Final locked price ${quote.pricing.final_price} rupees.`;
    setSpeaking(true);
    void Promise.resolve(speakWithProvider(summary, lang)).finally(() => {
      setTimeout(() => setSpeaking(false), 3000);
    });
  };

  const monthly = Math.round(quote.pricing.final_price / 12);

  return (
    <PhoneShell
      theme="dark"
      bottomCta={
        <div className="flex items-center gap-2.5">
          <Link href="/pay/success" className="flex-1">
            <Button variant="aqua">
              <Mic size={17} strokeWidth={2.3} />
              <span className="hi">
                {lang === "hi"
                  ? "आगे बढ़ें"
                  : lang === "te"
                  ? "ముందుకు వెళ్ళండి"
                  : "Proceed"}
              </span>
              <span className="num">· {formatINR(quote.pricing.final_price)}</span>
            </Button>
          </Link>
          <button
            type="button"
            onClick={() => setShowInput((v) => !v)}
            aria-label="Type your insurance question"
            className={`w-[54px] h-[54px] rounded-[18px] border flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
              showInput
                ? "bg-indigo border-indigo-400 text-white"
                : "bg-white/[0.08] border-white/15 text-white/85 hover:text-white"
            }`}
          >
            <Keyboard size={19} />
          </button>
        </div>
      }
    >
      {/* Top bar: Logo + Language pill */}
      <div className="flex items-center justify-between pt-3 pb-3">
        <Link href="/" aria-label="Back to Insuro home">
          <Logo dark size={32} />
        </Link>

        <button
          type="button"
          onClick={() =>
            handleLangChange(lang === "hi" ? "te" : lang === "te" ? "en" : "hi")
          }
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/15 text-[12px] font-bold text-white cursor-pointer"
        >
          <Sparkles size={13} className="text-aqua-light" />
          <span className={lang === "hi" ? "hi" : lang === "te" ? "te" : ""}>
            {lang === "hi" ? "हिन्दी" : lang === "te" ? "తెలుగు" : "English"}
          </span>
          <ChevronRight size={13} className="text-white/60" />
        </button>
      </div>

      {/* Segmented language bar + Listening status pill */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="inline-flex items-center p-1 rounded-full bg-white/[0.07] border border-white/12">
          {(
            [
              { id: "hi", label: "हिन्दी", cls: "hi" },
              { id: "te", label: "తెలుగు", cls: "te" },
              { id: "en", label: "English", cls: "" },
            ] as const
          ).map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => handleLangChange(l.id)}
              className={`px-3 py-1 rounded-full text-[11.5px] font-bold transition-colors cursor-pointer ${
                l.cls
              } ${
                lang === l.id
                  ? "bg-indigo text-white shadow-sm"
                  : "text-white/70 hover:text-white"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={handleVoice}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] border border-white/12 text-[11.5px] font-bold text-white/90 cursor-pointer"
        >
          <span
            className={`w-2 h-2 rounded-full bg-aqua ${
              listening ? "animate-ping" : ""
            }`}
          />
          <span>{listening ? "Listening..." : "Tap mic"}</span>
        </button>
      </div>

      {/* 3D Voice Orb + Waveform */}
      <div className="flex items-center justify-between gap-4 px-2 py-2 mb-4">
        <button
          type="button"
          onClick={handleVoice}
          aria-label="Toggle voice input"
          className={`relative w-24 h-24 rounded-full p-1 flex items-center justify-center shrink-0 transition-transform active:scale-95 cursor-pointer ${
            listening ? "scale-105" : ""
          }`}
          style={{
            background:
              "conic-gradient(from 180deg, rgba(67,227,208,0.85), rgba(75,91,255,0.6), rgba(67,227,208,0.2), rgba(67,227,208,0.85))",
            boxShadow: "0 0 38px rgba(67, 227, 208, 0.35)",
          }}
        >
          <div className="w-full h-full rounded-full bg-[#09102D] overflow-hidden flex items-center justify-center">
            <img
              src="/3d/voice.png"
              alt="Voice orb"
              className="w-20 h-20 object-contain"
            />
          </div>
        </button>

        <div
          className="flex-1 flex items-center justify-center gap-1.5 h-16"
          aria-hidden="true"
        >
          {WAVE_HEIGHTS.map((h, i) => (
            <span
              key={i}
              className={`w-1 rounded-full transition-all ${
                listening || loading ? "animate-pulse" : ""
              }`}
              style={{
                height: `${h}px`,
                background:
                  i % 3 === 0
                    ? "linear-gradient(180deg, #7DF0E1 0%, #4B5BFF 100%)"
                    : "linear-gradient(180deg, #43E3D0 0%, #3B49E6 100%)",
                opacity: i % 2 === 0 ? 0.95 : 0.6,
              }}
            />
          ))}
        </div>
      </div>

      {/* User Transcript Bubble */}
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={() => setShowInput((v) => !v)}
          aria-label="Edit your question"
          className="max-w-[88%] text-left rounded-[22px] rounded-tr-md px-4 py-3 text-[14px] font-bold text-white leading-snug shadow-[0_14px_28px_-12px_rgba(75,91,255,0.7)] cursor-pointer hover:brightness-110 transition-all"
          style={{
            background: "linear-gradient(135deg, #5B68FF 0%, #3B49E6 100%)",
          }}
        >
          <span className={lang === "hi" ? "hi" : lang === "te" ? "te" : ""}>
            {prompt}
          </span>
          <span className="block text-[10px] font-semibold text-white/70 mt-1">
            {showInput ? "Hide keyboard" : "Tap to edit or type"}
          </span>
        </button>
      </div>

      {/* Expandable text input */}
      {showInput ? (
        <div className="mb-3.5 flex items-center gap-2">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") void handleFetchQuote();
            }}
            placeholder="Ask in Hindi, Telugu, or English..."
            className="flex-1 h-11 rounded-2xl bg-white/10 border border-white/15 px-3.5 text-[13px] text-white placeholder:text-white/45 focus:outline-none focus:border-aqua"
          />
          <button
            type="button"
            onClick={() => void handleFetchQuote()}
            disabled={loading}
            className="w-11 h-11 rounded-2xl bg-indigo flex items-center justify-center text-white shrink-0 cursor-pointer"
            aria-label="Update quote"
          >
            {loading ? (
              <Loader2 size={16} className="animate-spin" />
            ) : (
              <Send size={16} />
            )}
          </button>
        </div>
      ) : null}

      {error ? (
        <div className="p-3 rounded-2xl bg-danger/20 border border-danger/35 text-[12px] text-[#FF9A9A] mb-3">
          {error}
        </div>
      ) : null}

      {/* Recommended Plan Card */}
      <GlassCard dark className="p-4 space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <Chip variant="ok" dark sm icon={<Sparkles size={11} />}>
            Best real value
          </Chip>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleSpeak}
              aria-label="Listen to quote summary"
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-colors ${
                speaking
                  ? "bg-aqua/20 text-aqua-light border border-aqua/40"
                  : "text-aqua-light hover:bg-white/10"
              }`}
            >
              <Volume2 size={13} className={speaking ? "animate-pulse" : ""} />{" "}
              {speaking ? "Speaking..." : "Listen"}
            </button>
            <ScoreRing
              score={quote.recommended.insuro_score}
              size={48}
              strokeWidth={5}
              dark
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[13px] font-bold text-white/80 truncate">
              {quote.recommended.display_name} ·{" "}
              {formatLakhs(quote.recommended.default_sum_insured)}
            </p>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="num text-[32px] font-extrabold text-white leading-none">
                {formatINR(monthly)}
              </span>
              <span className="text-[12.5px] font-semibold text-white/60">
                /month
              </span>
            </div>
          </div>

          <img
            src="/3d/family.png"
            alt="Family health plan"
            className="w-22 h-22 object-contain shrink-0 drop-shadow-[0_10px_18px_rgba(0,0,0,0.45)]"
          />
        </div>

        {/* Feature chips */}
        <div className="flex flex-wrap items-center gap-1.5">
          <Chip variant="ben" dark sm icon>
            No room rent limit
          </Chip>
          <Chip variant="ben" dark sm icon>
            No co-pay
          </Chip>
          <Chip variant="red" dark sm icon>
            2 watch-outs
          </Chip>
        </div>

        {quote.followUp ? (
          <p className="text-[12px] text-[#FFCB73] bg-warn/15 border border-warn/25 rounded-xl px-3 py-2">
            {quote.followUp}
          </p>
        ) : null}

        {/* Base + GST = Final */}
        <div className="rounded-2xl bg-white/[0.06] border border-white/10 px-3.5 py-2.5 flex items-center justify-between text-center">
          <div>
            <p className="text-[10.5px] text-white/55">Base</p>
            <p className="num text-[14px] font-extrabold text-white">
              {formatINR(quote.pricing.base)}
            </p>
          </div>
          <span className="text-white/40 font-bold">+</span>
          <div>
            <p className="text-[10.5px] text-white/55">GST</p>
            <p className="num text-[14px] font-extrabold text-white">
              {formatINR(quote.pricing.gst)}
            </p>
          </div>
          <span className="text-white/40 font-bold">=</span>
          <div>
            <p className="text-[10.5px] text-white/55">Final (1 yr)</p>
            <p className="num text-[14px] font-extrabold text-aqua-light">
              {formatINR(quote.pricing.final_price)}
            </p>
          </div>
        </div>

        {/* Price locked strip */}
        <div className="rounded-2xl bg-aqua/10 border border-aqua/25 px-3.5 py-2.5 space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-[12px] font-extrabold text-aqua-light">
              <Lock size={13} /> Price locked
            </span>
            <span className="num text-[15px] font-extrabold text-white">
              {mm}:{ss}
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-white/75">
              <PhoneOff size={12} /> No calls
            </span>
          </div>
          <p className="text-[11px] text-white/65 leading-snug">
            Quote won&apos;t increase for 30 mins. No spam calls — buy only if you want.
          </p>
        </div>
      </GlassCard>
    </PhoneShell>
  );
}
