"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, Upload, Loader2 } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { DEMO_CLAIM_2048 } from "@/lib/demo/seedData";

export default function ClaimDocumentsTrackerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const claim = DEMO_CLAIM_2048;

  const [docs, setDocs] = useState(claim.documents);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUploadCheck = async (file: File | undefined) => {
    if (!file) return;
    setChecking(true);
    setError(null);
    try {
      const form = new FormData();
      form.append("consent", "true");
      form.append("file", file);
      const res = await fetch("/api/claims/check-document", {
        method: "POST",
        body: form,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Document check failed.");
      } else if (Array.isArray(data.pages) && data.pages.length > 0) {
        const first = data.pages[0];
        setDocs((prev) => [
          {
            id: `doc-${Date.now()}`,
            kind: `${first.document_type || file.name}`,
            required: true,
            check_status: data.overall === "passed" ? "passed" : "fix_needed",
            issues: first.issues || [],
          },
          ...prev,
        ]);
      }
    } catch {
      setError("Network error while checking document.");
    } finally {
      setChecking(false);
    }
  };

  const hasIssue = docs.some((d) => d.check_status === "fix_needed");

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <Link href={`/claims/${id}/advocate`} className="block">
          <Button variant="pri">Claim rejected? Open Advocate</Button>
        </Link>
      }
    >
      <ScreenHeader
        title="Documents & Tracker"
        subtitle={`${claim.claim_no} · ${claim.patient_name}`}
        backHref="/claims/new"
      />

      {/* Action needed */}
      {hasIssue ? (
        <div className="rounded-[22px] p-4 bg-[#FFECEE] border border-[#FFD3D6] mb-3.5 space-y-2">
          <div className="flex items-center gap-2 text-[#C2323A] font-extrabold text-[13.5px]">
            <AlertTriangle size={17} />
            <span>Action needed · Re-upload blurry bill</span>
          </div>
          <p className="text-[12.5px] text-[#8F2128]">
            Page 2 of the final hospital bill is too blurry to read item totals. Fix before TPA review.
          </p>
          <label className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#C2323A] text-white text-[12px] font-bold cursor-pointer">
            {checking ? <Loader2 size={14} className="animate-spin" /> : <Upload size={14} />}
            <span>{checking ? "Checking with AI..." : "Re-upload clear photo"}</span>
            <input
              type="file"
              accept="image/*,application/pdf"
              className="hidden"
              onChange={(e) => void handleUploadCheck(e.target.files?.[0])}
            />
          </label>
        </div>
      ) : null}

      {error ? (
        <div className="p-3 rounded-2xl bg-[#FFECEE] border border-[#FFD3D6] text-[12px] text-[#C2323A] mb-3">
          {error}
        </div>
      ) : null}

      {/* Document checklist */}
      <GlassCard className="mb-3.5 space-y-2.5">
        <div className="flex items-center justify-between">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
            AI Document Checker
          </p>
          <label className="text-[11.5px] font-bold text-indigo-600 cursor-pointer hover:underline">
            + Check new file
            <input
              type="file"
              accept="image/*,application/pdf"
              className="hidden"
              onChange={(e) => void handleUploadCheck(e.target.files?.[0])}
            />
          </label>
        </div>
        {docs.map((doc) => (
          <div
            key={doc.id}
            className="flex items-start justify-between gap-2 py-2 border-b last:border-b-0 border-line"
          >
            <div className="min-w-0">
              <p className="text-[13px] font-bold text-ink">{doc.kind}</p>
              {doc.issues.length > 0 ? (
                <p className="text-[11.5px] text-danger mt-0.5">{doc.issues[0].detail}</p>
              ) : null}
            </div>
            {doc.check_status === "passed" ? (
              <Chip variant="ben" sm icon>
                Passed
              </Chip>
            ) : (
              <Chip variant="red" sm>
                Fix needed
              </Chip>
            )}
          </div>
        ))}
      </GlassCard>

      {/* 5-step timeline */}
      <GlassCard className="space-y-3">
        <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-muted">
          5-Step Claim Tracker
        </p>
        <div className="space-y-3">
          {claim.steps.map((step) => {
            const isDone = step.status === "done";
            const isAction = step.status === "action_needed";
            const isCurrent = step.status === "current";
            return (
              <div key={step.step_no} className="flex items-start gap-3">
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-extrabold shrink-0 mt-0.5 ${
                    isDone
                      ? "bg-ok text-white"
                      : isAction
                        ? "bg-danger text-white"
                        : isCurrent
                          ? "bg-indigo text-white"
                          : "bg-line text-muted"
                  }`}
                >
                  {isDone ? <CheckCircle2 size={15} /> : step.step_no}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[13px] font-extrabold text-ink">{step.title}</p>
                    <span className="text-[11px] font-bold text-muted">{step.due_date}</span>
                  </div>
                  <p className="text-[11.5px] text-muted">
                    Owner: {step.owner_role} ({step.owner_initials})
                  </p>
                  {step.note ? (
                    <p className="text-[11.5px] text-danger font-semibold mt-0.5">
                      {step.note}
                    </p>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </PhoneShell>
  );
}
