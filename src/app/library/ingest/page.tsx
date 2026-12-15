"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FileUp, Link as LinkIcon, ShieldCheck, Loader2, CheckCircle2 } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

const STEPS = [
  "Extracting text & page numbers...",
  "Splitting clauses by headings...",
  "AI classifying benefits, red flags & fine print (EN/HI/TE)...",
  "Verifying quotes & computing Insuro Score...",
];

export default function IngestPolicyPage() {
  const router = useRouter();
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [consented, setConsented] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleIngest = async () => {
    if (!consented) return;
    if (!file && !url.trim()) {
      setError("Please select a PDF file or paste a public PDF URL.");
      return;
    }

    setLoading(true);
    setError(null);
    setStepIdx(0);

    const timer = setInterval(() => {
      setStepIdx((prev) => (prev < STEPS.length - 1 ? prev + 1 : prev));
    }, 2400);

    try {
      const form = new FormData();
      form.append("consent", "true");
      if (name.trim()) form.append("name", name.trim());
      if (url.trim()) form.append("url", url.trim());
      if (file) form.append("file", file);

      const res = await fetch("/api/ingest", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      clearInterval(timer);

      if (!res.ok) {
        setError(data.error || "Failed to analyse policy PDF.");
        setLoading(false);
        return;
      }

      if (data?.policy?.id) {
        try {
          sessionStorage.setItem(`insuro_policy_${data.policy.id}`, JSON.stringify(data.policy));
        } catch {
          // Ignore storage quota issues
        }
        router.push(`/policy/${data.policy.id}`);
      }
    } catch {
      clearInterval(timer);
      setError("Network error while running policy X-ray.");
      setLoading(false);
    }
  };

  return (
    <PhoneShell theme="dark">
      <ScreenHeader
        dark
        title="Add PDF / URL"
        subtitle="Live AI Policy X-ray"
        backHref="/library"
      />

      <GlassCard dark className="mb-3.5 space-y-3">
        <p className="text-[13px] font-bold text-white">
          Paste a public Indian insurer PDF URL or upload a policy PDF:
        </p>

        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Policy name (optional, e.g. Optima Secure)"
          className="w-full h-10 rounded-xl bg-white/10 border border-white/15 px-3 text-[12.5px] text-white placeholder:text-white/45 focus:outline-none focus:border-aqua"
        />

        <div className="flex items-center gap-2">
          <LinkIcon size={16} className="text-aqua-light shrink-0" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="https://insurer.com/policy-wording.pdf"
            className="flex-1 h-10 rounded-xl bg-white/10 border border-white/15 px-3 text-[12.5px] text-white placeholder:text-white/45 focus:outline-none focus:border-aqua"
          />
        </div>

        <label className="flex items-center justify-center gap-2 h-20 rounded-2xl border border-dashed border-white/25 bg-white/[0.04] text-[12.5px] font-bold text-white/80 cursor-pointer hover:bg-white/[0.08] px-3 text-center">
          <FileUp size={17} className="text-aqua-light shrink-0" />
          <span className="truncate">{file ? file.name : "Choose policy PDF"}</span>
          <input
            type="file"
            accept="application/pdf"
            className="hidden"
            onChange={(e) => setFile(e.target.files?.[0] ?? null)}
          />
        </label>
      </GlassCard>

      {/* DPDP Consent */}
      <GlassCard dark className="mb-4">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={consented}
            onChange={(e) => setConsented(e.target.checked)}
            className="mt-1 accent-[#43E3D0]"
          />
          <span className="text-[12px] text-white/80 leading-snug">
            <strong className="text-white inline-flex items-center gap-1">
              <ShieldCheck size={13} className="text-aqua-light" /> DPDP Consent:
            </strong>{" "}
            I consent to Insuro extracting text and analysing clauses from this document.
          </span>
        </label>
      </GlassCard>

      {loading ? (
        <GlassCard dark className="mb-4 space-y-2.5">
          {STEPS.map((s, idx) => (
            <div key={s} className="flex items-center gap-2.5 text-[12.5px]">
              {idx < stepIdx ? (
                <CheckCircle2 size={15} className="text-aqua-light shrink-0" />
              ) : idx === stepIdx ? (
                <Loader2 size={15} className="text-aqua-light animate-spin shrink-0" />
              ) : (
                <span className="w-3.5 h-3.5 rounded-full border border-white/25 shrink-0" />
              )}
              <span className={idx <= stepIdx ? "text-white font-bold" : "text-white/45"}>
                {s}
              </span>
            </div>
          ))}
        </GlassCard>
      ) : null}

      {error ? (
        <div className="p-3.5 rounded-2xl bg-danger/20 border border-danger/35 text-[12.5px] text-[#FF9A9A] mb-3">
          {error}
        </div>
      ) : null}

      <Button variant="aqua" disabled={!consented || loading} onClick={handleIngest}>
        {loading ? "Analysing policy..." : "Run live AI X-ray"}
      </Button>
    </PhoneShell>
  );
}
