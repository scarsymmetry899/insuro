"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FileUp, Link as LinkIcon, ShieldCheck, Loader2, CheckCircle2, X, AlertCircle } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { addUploadedPolicyToSession } from "@/lib/user/session";

const STEPS = [
  "Extracting text & page numbers...",
  "Splitting clauses by headings...",
  "AI classifying benefits, red flags & fine print (EN/HI/TE)...",
  "Verifying quotes & computing Insuro Score...",
];

export default function IngestPolicyPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [url, setUrl] = useState("");
  const [name, setName] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [consented, setConsented] = useState(false);
  const [loading, setLoading] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [error, setError] = useState<string | null>(null);

  const handleClearFile = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleIngest = async () => {
    if (!file && !url.trim()) {
      setError("Step 1: Please upload a policy PDF from your device or paste a public PDF link.");
      return;
    }
    if (!consented) {
      setError("Step 2: Please tick the DPDP Privacy Consent box below so Insuro has your permission to read this PDF.");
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
        addUploadedPolicyToSession(data.policy.id);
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

      <GlassCard dark className="mb-3.5 space-y-3.5">
        <div>
          <p className="text-[13.5px] font-extrabold text-white">
            Upload your policy PDF or paste its link
          </p>
          <p className="text-[11.5px] text-white/65 mt-0.5 leading-snug">
            AI will read every page and sort clauses into benefits, red flags, and fine print.
          </p>
        </div>

        <div className="space-y-1">
          <label htmlFor="policy-name-input" className="block text-[11.5px] font-bold text-white/80">
            Policy name (optional)
          </label>
          <input
            id="policy-name-input"
            type="text"
            value={name}
            disabled={loading}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. HDFC Ergo Optima Secure"
            className="w-full h-10 rounded-xl bg-white/10 border border-white/15 px-3 text-[12.5px] text-white placeholder:text-white/45 focus:outline-none focus:border-aqua disabled:opacity-60"
          />
          <p className="text-[10.5px] text-white/50">
            Leave blank to use the PDF file name automatically.
          </p>
        </div>

        <div className="space-y-1">
          <label htmlFor="policy-url-input" className="block text-[11.5px] font-bold text-white/80">
            Option A: Paste a public insurer PDF link
          </label>
          <div className="flex items-center gap-2">
            <LinkIcon size={16} className="text-aqua-light shrink-0" />
            <input
              id="policy-url-input"
              type="url"
              value={url}
              disabled={loading}
              onChange={(e) => {
                setUrl(e.target.value);
                if (error) setError(null);
              }}
              placeholder="https://insurer.com/policy-wording.pdf"
              className="flex-1 h-10 rounded-xl bg-white/10 border border-white/15 px-3 text-[12.5px] text-white placeholder:text-white/45 focus:outline-none focus:border-aqua disabled:opacity-60"
            />
            {url && !loading ? (
              <button
                type="button"
                onClick={() => setUrl("")}
                aria-label="Clear PDF link"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/75 shrink-0 cursor-pointer"
              >
                <X size={14} />
              </button>
            ) : null}
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="block text-[11.5px] font-bold text-white/80">
            Option B: Upload a PDF from your phone or computer
          </span>
          <label className="flex items-center justify-center gap-2 h-20 rounded-2xl border border-dashed border-white/25 bg-white/[0.04] text-[12.5px] font-bold text-white/85 cursor-pointer hover:bg-white/[0.08] px-3 text-center transition-colors">
            <FileUp size={17} className="text-aqua-light shrink-0" />
            <span className="truncate">
              {file
                ? `${file.name} (${Math.max(1, Math.round(file.size / 1024))} KB)`
                : "Tap to choose a policy PDF"}
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              disabled={loading}
              className="hidden"
              onChange={(e) => {
                setFile(e.target.files?.[0] ?? null);
                if (error) setError(null);
              }}
            />
          </label>
          {file && !loading ? (
            <div className="flex items-center justify-between text-[11px] text-aqua-light px-1">
              <span>PDF ready for AI X-ray</span>
              <button
                type="button"
                onClick={handleClearFile}
                className="underline text-white/70 hover:text-white cursor-pointer"
              >
                Remove file
              </button>
            </div>
          ) : null}
        </div>
      </GlassCard>

      {/* DPDP Consent */}
      <GlassCard dark className="mb-4">
        <label className="flex items-start gap-2.5 cursor-pointer">
          <input
            type="checkbox"
            checked={consented}
            disabled={loading}
            onChange={(e) => {
              setConsented(e.target.checked);
              if (error) setError(null);
            }}
            className="mt-1 accent-[#43E3D0] w-4 h-4 shrink-0 cursor-pointer"
          />
          <span className="text-[12px] text-white/85 leading-snug">
            <strong className="text-white inline-flex items-center gap-1">
              <ShieldCheck size={13} className="text-aqua-light" /> DPDP Privacy Consent (Required):
            </strong>{" "}
            I allow Insuro to read this document and extract clauses, red flags, and plain-language explanations. You can delete your data anytime in{" "}
            <Link href="/profile" className="underline text-aqua-light">
              Profile
            </Link>
            .
          </span>
        </label>
      </GlassCard>

      {loading ? (
        <GlassCard dark className="mb-4 space-y-2.5 border border-aqua/30">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-extrabold text-white">
              Analysing your policy...
            </p>
            <span className="text-[11px] font-bold text-aqua-light">
              ~15–30 sec
            </span>
          </div>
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
          <p className="text-[11px] text-white/60 pt-1 leading-snug">
            Once finished, your Policy X-ray will open automatically with green benefits, ranked red flags, and Real Cover Value.
          </p>
        </GlassCard>
      ) : null}

      {error ? (
        <div
          role="alert"
          className="p-3.5 rounded-2xl bg-danger/20 border border-danger/35 text-[12.5px] text-[#FF9A9A] mb-3 flex items-start gap-2.5"
        >
          <AlertCircle size={16} className="shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="font-bold">Could not start X-ray</p>
            <p className="mt-0.5 leading-snug">{error}</p>
          </div>
          <button
            type="button"
            onClick={() => setError(null)}
            aria-label="Dismiss error"
            className="text-white/70 hover:text-white shrink-0 cursor-pointer"
          >
            <X size={14} />
          </button>
        </div>
      ) : null}

      <Button variant="aqua" disabled={loading} onClick={handleIngest}>
        {loading ? "Analysing policy..." : "Run live AI X-ray"}
      </Button>

      <p className="text-center text-[11px] text-white/55 mt-2.5 leading-snug">
        {!consented
          ? "Tick the DPDP Privacy Consent box above, then tap Run live AI X-ray."
          : "AI will decode your policy and open the full X-ray screen automatically."}
      </p>
    </PhoneShell>
  );
}
