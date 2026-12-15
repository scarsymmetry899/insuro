"use client";

import React, { useState } from "react";
import { X, Mic, Send, Sparkles, Volume2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Chip } from "./Chip";
import { DisclaimerNote } from "./Badges";

interface AskInsuroSheetProps {
  open: boolean;
  onClose: () => void;
}

interface Citation {
  clause_no?: string | null;
  page?: number | null;
  policy_name?: string | null;
}

interface AskResponse {
  answer: string;
  language: string;
  citations: Citation[];
  needs_human: boolean;
}

export function AskInsuroSheet({ open, onClose }: AskInsuroSheetProps) {
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState<"en" | "hi" | "te">("en");
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AskResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleVoice = () => {
    const SpeechRecognition =
      (window as unknown as Record<string, unknown>).SpeechRecognition ||
      (window as unknown as Record<string, unknown>).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setError("Voice recognition is not supported in this browser. Type your question below.");
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const recognition = new (SpeechRecognition as any)();
    recognition.lang = lang === "hi" ? "hi-IN" : lang === "te" ? "te-IN" : "en-IN";
    recognition.interimResults = false;
    setListening(true);
    setError(null);

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    recognition.onresult = (event: any) => {
      const transcript = event.results?.[0]?.[0]?.transcript ?? "";
      setQuery(transcript);
      setListening(false);
      if (transcript) {
        void submitQuery(transcript);
      }
    };
    recognition.onerror = () => {
      setListening(false);
      setError("Could not hear clearly. Please type your question.");
    };
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  const speakAnswer = (text: string, targetLang: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = targetLang === "hi" ? "hi-IN" : targetLang === "te" ? "te-IN" : "en-IN";
    window.speechSynthesis.speak(utter);
  };

  const submitQuery = async (textToAsk?: string) => {
    const q = (textToAsk ?? query).trim();
    if (!q) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: q, language: lang }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to answer right now.");
      } else {
        setResult(data);
      }
    } catch {
      setError("Network error while reaching Insuro AI.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm p-3"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[390px] rounded-[28px] bg-[#0C1230] border border-white/15 text-white p-5 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-indigo/25 border border-indigo-400/40 flex items-center justify-center text-aqua-light">
                  <Sparkles size={16} />
                </span>
                <div>
                  <h2 className="text-[15px] font-extrabold leading-tight">Ask Insuro</h2>
                  <p className="text-[11px] text-white/60">
                    Answers only from your policies &amp; library with citations
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Ask Insuro"
                className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white/75 hover:text-white cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex items-center gap-1.5 mb-3">
              {(
                [
                  { id: "en", label: "English" },
                  { id: "hi", label: "हिन्दी" },
                  { id: "te", label: "తెలుగు" },
                ] as const
              ).map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => setLang(l.id)}
                  className={`px-3 py-1 rounded-full text-[11.5px] font-bold transition-colors cursor-pointer ${
                    lang === l.id
                      ? "bg-aqua text-[#04141A]"
                      : "bg-white/10 text-white/70 hover:text-white"
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 mb-3">
              <button
                type="button"
                onClick={handleVoice}
                className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 transition-all cursor-pointer ${
                  listening
                    ? "bg-aqua text-[#04141A] animate-pulse"
                    : "bg-indigo text-white"
                }`}
                aria-label="Speak question"
              >
                <Mic size={18} />
              </button>
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") void submitQuery();
                }}
                placeholder="Ask about room rent, cataract, waiting period..."
                className="flex-1 h-11 rounded-2xl bg-white/10 border border-white/15 px-3.5 text-[13.5px] text-white placeholder:text-white/45 focus:outline-none focus:border-aqua"
              />
              <button
                type="button"
                onClick={() => void submitQuery()}
                disabled={loading || !query.trim()}
                className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 disabled:opacity-40 flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Send question"
              >
                <Send size={16} />
              </button>
            </div>

            {loading ? (
              <div className="p-4 rounded-2xl bg-white/[0.06] text-[13px] text-white/75">
                Checking your policy clauses...
              </div>
            ) : null}

            {error ? (
              <div className="p-3.5 rounded-2xl bg-danger/15 border border-danger/30 text-[12.5px] text-[#FF9A9A] mb-2">
                {error}
              </div>
            ) : null}

            {result ? (
              <div className="p-4 rounded-2xl bg-white/[0.07] border border-white/12 space-y-2.5 mb-2">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[13.5px] leading-relaxed text-white/95">
                    {result.answer}
                  </p>
                  <button
                    type="button"
                    onClick={() => speakAnswer(result.answer, result.language)}
                    aria-label="Listen to answer"
                    className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center shrink-0 text-aqua-light cursor-pointer"
                  >
                    <Volume2 size={15} />
                  </button>
                </div>
                {result.citations.length > 0 ? (
                  <div className="flex flex-wrap gap-1.5">
                    {result.citations.map((c, idx) => (
                      <Chip key={idx} variant="soft" dark sm>
                        {c.clause_no ? `Cl. ${c.clause_no}` : "Clause"}
                        {c.page ? `, p.${c.page}` : ""}
                      </Chip>
                    ))}
                  </div>
                ) : null}
                {result.needs_human ? (
                  <p className="text-[11.5px] text-warn">
                    Not enough certainty in your wording — we recommend speaking to a human advisor.
                  </p>
                ) : null}
              </div>
            ) : null}

            <DisclaimerNote dark />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
