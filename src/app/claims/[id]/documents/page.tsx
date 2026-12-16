"use client";

import React, { use, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  Bell,
  CheckCircle2,
  Upload,
  Loader2,
  ScanLine,
  FileText,
  ArrowRight,
} from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { GlassCard } from "@/components/ui/GlassCard";
import { ScoreRing } from "@/components/ui/ScoreRing";
import { Chip } from "@/components/ui/Chip";
import { Button } from "@/components/ui/Button";
import { DEMO_CLAIM_2048 } from "@/lib/demo/seedData";
import { formatINR } from "@/lib/format";

export default function ClaimDocumentsTrackerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const claim = DEMO_CLAIM_2048;

  const [docs, setDocs] = useState(claim.documents);
  const [checking, setChecking] = useState(false);
  const [alertsOn, setAlertsOn] = useState(true);
  const [alertNotice, setAlertNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const toggleAlerts = () => {
    setAlertsOn((prev) => {
      const next = !prev;
      setAlertNotice(
        next
          ? "Claim status reminders turned on (Simulated)."
          : "Claim status reminders paused (Simulated)."
      );
      return next;
    });
  };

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

  const fixCount = docs.filter((d) => d.check_status === "fix_needed").length;
  const passedCount = docs.filter((d) => d.check_status === "passed").length;
  const totalCount = docs.length;
  const ringPct = totalCount > 0 ? Math.round((passedCount / totalCount) * 100) : 40;

  return (
    <PhoneShell
      theme="light"
      bottomCta={
        <div className="flex items-center gap-2.5">
          <Link href={`/claims/${id}/advocate`} className="flex-1 block">
            <Button variant="pri">
              Claim rejected? Get appeal help <ArrowRight size={17} />
            </Button>
          </Link>
          <label
            aria-label="Upload document to check"
            title="Upload a bill or medical paper to check"
            className="h-14 px-3.5 rounded-[18px] bg-white border border-[#E1E5F2] shadow-[0_6px_16px_-10px_rgba(18,26,80,0.3)] flex flex-col items-center justify-center gap-0.5 text-indigo-600 hover:bg-indigo-soft transition-colors cursor-pointer shrink-0"
          >
            {checking ? <Loader2 size={18} className="animate-spin" /> : <Upload size={18} />}
            <span className="text-[10px] font-extrabold leading-none">
              {checking ? "Wait" : "Upload"}
            </span>
            <input
              type="file"
              accept="image/*,application/pdf"
              className="hidden"
              onChange={(e) => void handleUploadCheck(e.target.files?.[0])}
            />
          </label>
        </div>
      }
    >
      {/* Dark curved header matching 11_document_checker_tracker */}
      <div
        className="-mx-5 -mt-2 px-5 pt-4 pb-6 rounded-b-[36px] text-white"
        style={{
          background:
            "radial-gradient(80% 80% at 85% 0%, rgba(91,104,255,.75), transparent 60%), radial-gradient(60% 60% at 0% 40%, rgba(67,227,208,.28), transparent 65%), linear-gradient(170deg, #0A0F2C, #121A4A 70%, #18225E)",
        }}
      >
        <header className="flex items-center justify-between gap-3 pb-3.5">
          <button
            type="button"
            onClick={() => router.push("/claims/new")}
            aria-label="Go back"
            className="w-10 h-10 rounded-[14px] bg-white/10 border border-white/15 flex items-center justify-center text-white hover:bg-white/15 transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft size={20} strokeWidth={2.2} />
          </button>
          <div className="text-center min-w-0 flex-1">
            <h1 className="text-[17px] font-extrabold tracking-[-0.02em] text-white truncate">
              Claim {claim.claim_no}
            </h1>
            <p className="text-[11.5px] font-semibold text-white/65 truncate">
              Cataract · {claim.patient_name} · sample
            </p>
          </div>
          <button
            type="button"
            onClick={toggleAlerts}
            aria-label={alertsOn ? "Pause claim reminders" : "Turn on claim reminders"}
            title={alertsOn ? "Reminders on — tap to pause" : "Reminders paused — tap to turn on"}
            className={`w-10 h-10 rounded-[14px] border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              alertsOn
                ? "bg-white/15 border-white/25 text-aqua-light"
                : "bg-white/10 border-white/15 text-white/60"
            }`}
          >
            <Bell size={18} />
          </button>
        </header>

        {/* Glass dark summary card */}
        <div className="glass-dark p-3.5 rounded-[24px] flex items-center gap-3.5">
          <div className="relative shrink-0">
            <ScoreRing score={ringPct} size={64} strokeWidth={6} dark />
            <div className="absolute inset-0 flex items-center justify-center bg-[#0D1336]/80 rounded-full m-2">
              <span className="num text-[14px] font-extrabold text-white">
                {fixCount}/{totalCount}
              </span>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[15px] font-extrabold text-white truncate">
                {fixCount > 0
                  ? `${fixCount} ${fixCount === 1 ? "doc needs a fix" : "docs need a fix"}`
                  : "All documents ready"}
              </p>
              <Chip variant={fixCount > 0 ? "amb" : "ben"} dark sm>
                {fixCount > 0 ? "Action needed" : "Ready"}
              </Chip>
            </div>
            <div className="mt-1.5">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-white text-indigo-ink text-[11px] font-extrabold">
                Est. payout {formatINR(claim.estimated_payout)}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-3 mt-3 mb-4">
        {alertNotice ? (
          <div className="p-3 rounded-2xl bg-[#EEF0FF] border border-[#D9DEFF] text-[12px] font-semibold text-indigo-ink flex items-center justify-between gap-2">
            <span>{alertNotice}</span>
            <button
              type="button"
              onClick={() => setAlertNotice(null)}
              className="text-[11px] font-extrabold text-indigo-600 cursor-pointer shrink-0"
            >
              Dismiss
            </button>
          </div>
        ) : null}

        {error ? (
          <div className="p-3 rounded-2xl bg-[#FFECEE] border border-[#FFD3D6] text-[12px] text-[#C2323A]">
            {error}
          </div>
        ) : null}

        {/* Document check card */}
        <GlassCard className="space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[15.5px] font-extrabold text-ink">Document check</h2>
              <p className="text-[11px] text-muted">
                Upload a photo or PDF — AI checks for missing stamps or pages
              </p>
            </div>
            <label className="inline-flex items-center gap-1 text-[11.5px] font-bold text-indigo-600 cursor-pointer hover:underline shrink-0 pt-0.5">
              <ScanLine size={13} />
              <span>{checking ? "Checking..." : "Scan & check doc"}</span>
              <input
                type="file"
                accept="image/*,application/pdf"
                className="hidden"
                onChange={(e) => void handleUploadCheck(e.target.files?.[0])}
              />
            </label>
          </div>

          <div className="divide-y divide-line">
            {docs.map((doc) => {
              const isFix = doc.check_status === "fix_needed";
              return (
                <div
                  key={doc.id}
                  className="flex items-center justify-between gap-2.5 py-2.5 first:pt-1 last:pb-1"
                >
                  <div className="w-10 h-11 rounded-xl bg-paper border border-line flex items-center justify-center text-muted shrink-0">
                    <FileText size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-extrabold text-ink truncate">{doc.kind}</p>
                    {doc.issues.length > 0 ? (
                      <div className="mt-1 flex items-center gap-1 flex-wrap">
                        <Chip variant={isFix ? "amb" : "red"} sm>
                          {doc.issues[0].detail}
                        </Chip>
                      </div>
                    ) : (
                      <div className="mt-1">
                        <Chip variant="ben" sm icon>
                          Passed
                        </Chip>
                      </div>
                    )}
                  </div>
                  {isFix ? (
                    <label className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#0B1130] text-white text-[11px] font-bold cursor-pointer shrink-0 hover:bg-navy-800">
                      {checking ? (
                        <Loader2 size={12} className="animate-spin" />
                      ) : (
                        <Upload size={12} />
                      )}
                      <span>Re-upload</span>
                      <input
                        type="file"
                        accept="image/*,application/pdf"
                        className="hidden"
                        onChange={(e) => void handleUploadCheck(e.target.files?.[0])}
                      />
                    </label>
                  ) : (
                    <span className="text-[11px] font-bold text-muted shrink-0">Verified</span>
                  )}
                </div>
              );
            })}
          </div>
        </GlassCard>

        {/* 5-step Claim journey timeline */}
        <GlassCard className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-[15.5px] font-extrabold text-ink">Claim journey</h2>
            <button type="button" onClick={toggleAlerts} className="cursor-pointer">
              <Chip variant={alertsOn ? "soft" : "fine"} sm icon={<Bell size={11} />}>
                {alertsOn ? "Alerts on" : "Alerts off"}
              </Chip>
            </button>
          </div>

          <div className="space-y-3 relative">
            {claim.steps.map((step, idx) => {
              const isDone = step.status === "done";
              const isAction = step.status === "action_needed";
              const isCurrent = step.status === "current";
              return (
                <div key={step.step_no} className="flex items-center gap-2.5 relative">
                  {idx < claim.steps.length - 1 ? (
                    <span
                      className={`absolute left-[13px] top-7 w-0.5 h-5 ${
                        isDone ? "bg-ok/50" : "bg-line"
                      }`}
                    />
                  ) : null}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-extrabold shrink-0 z-10 ${
                      isDone
                        ? "bg-ok text-white"
                        : isAction
                          ? "bg-danger text-white"
                          : isCurrent
                            ? "bg-indigo text-white ring-4 ring-indigo/20"
                            : "bg-paper border border-line text-muted"
                    }`}
                  >
                    {isDone ? <CheckCircle2 size={14} /> : step.step_no}
                  </div>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-extrabold shrink-0 ${
                      isDone
                        ? "bg-[#F59E0B] text-white"
                        : isCurrent || isAction
                          ? "bg-[#7C3AED] text-white"
                          : "bg-paper text-muted"
                    }`}
                  >
                    {step.owner_initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-[13px] font-extrabold truncate ${
                        isDone || isCurrent || isAction ? "text-ink" : "text-muted"
                      }`}
                    >
                      {step.title}
                    </p>
                    {step.note ? (
                      <p className="text-[10.5px] text-danger font-semibold truncate">
                        {step.note}
                      </p>
                    ) : null}
                  </div>
                  <span
                    className={`text-[11px] font-bold shrink-0 ${
                      isDone
                        ? "text-[#0B7A55]"
                        : isAction || isCurrent
                          ? "text-indigo-600"
                          : "text-muted"
                    }`}
                  >
                    {step.due_date}
                  </span>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </PhoneShell>
  );
}
