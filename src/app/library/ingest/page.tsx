"use client";

import React, { useState } from "react";
import { FileUp, Link as LinkIcon, ShieldCheck } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

export default function IngestPolicyPage() {
  const [url, setUrl] = useState("");
  const [consented, setConsented] = useState(false);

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
        <label className="flex items-center justify-center gap-2 h-20 rounded-2xl border border-dashed border-white/25 bg-white/[0.04] text-[12.5px] font-bold text-white/80 cursor-pointer hover:bg-white/[0.08]">
          <FileUp size={17} className="text-aqua-light" />
          <span>Choose policy PDF</span>
          <input type="file" accept="application/pdf" className="hidden" />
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

      <Button variant="aqua" disabled={!consented}>
        Run AI X-ray (wired in Phase 1)
      </Button>
    </PhoneShell>
  );
}
