"use client";

import React, { useEffect, useState } from "react";
import { RotateCcw, FastForward, Zap, Activity, RefreshCw } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

interface AiLog {
  id: string;
  feature: string;
  model: string;
  input_summary: string;
  citations_verified: boolean;
  latency_ms: number;
  error: string | null;
  created_at: string;
}

export default function AdminPage() {
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [logs, setLogs] = useState<AiLog[]>([]);
  const [adminSecret, setAdminSecret] = useState("");

  const fetchLogs = async () => {
    try {
      const res = await fetch("/api/admin", {
        headers: adminSecret ? { "x-admin-secret": adminSecret } : {},
      });
      if (res.ok) {
        const data = await res.json();
        setLogs(data.logs || []);
      }
    } catch {
      // Ignore
    }
  };

  useEffect(() => {
    let cancelled = false;
    fetch("/api/admin", {
      headers: adminSecret ? { "x-admin-secret": adminSecret } : {},
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data?.logs) setLogs(data.logs);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [adminSecret]);

  const handleAction = async (action: "reset" | "advance_claim" | "delay_payout") => {
    try {
      const res = await fetch("/api/admin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(adminSecret ? { "x-admin-secret": adminSecret } : {}),
        },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      setStatusMsg(data.message || data.error || "Done");
      void fetchLogs();
    } catch {
      setStatusMsg("Failed to call admin API.");
    }
  };

  return (
    <PhoneShell theme="dark">
      <ScreenHeader dark title="Insuro Admin" subtitle="Demo & AI Logs" backHref="/" />

      <div className="space-y-3 mb-4">
        <GlassCard dark className="space-y-2.5">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-aqua-light">
            Demo controls
          </p>
          <input
            type="password"
            value={adminSecret}
            onChange={(e) => setAdminSecret(e.target.value)}
            placeholder="Admin secret (only if ADMIN_SECRET is set)"
            className="w-full h-9 rounded-xl bg-white/10 border border-white/15 px-3 text-[12px] text-white placeholder:text-white/40 focus:outline-none"
          />
          <Button variant="aqua" onClick={() => void handleAction("reset")}>
            <RotateCcw size={16} /> Reset demo (Rohan + CLM-2048)
          </Button>
          <div className="grid grid-cols-2 gap-2.5">
            <Button variant="dsec" onClick={() => void handleAction("advance_claim")}>
              <FastForward size={15} /> Advance claim
            </Button>
            <Button variant="dsec" onClick={() => void handleAction("delay_payout")}>
              <Zap size={15} /> Delay payout
            </Button>
          </div>
          {statusMsg ? (
            <p className="text-[12px] text-aqua-light font-semibold">{statusMsg}</p>
          ) : null}
        </GlassCard>

        <GlassCard dark className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-aqua-light" />
              <p className="text-[13.5px] font-extrabold text-white">AI Logs ({logs.length})</p>
            </div>
            <button
              type="button"
              onClick={() => void fetchLogs()}
              className="text-aqua-light p-1 cursor-pointer"
              aria-label="Refresh AI logs"
            >
              <RefreshCw size={14} />
            </button>
          </div>

          {logs.length === 0 ? (
            <p className="text-[12px] text-white/60">
              No live AI calls logged yet in this session. Try Policy X-ray, Claim Helper, Claim Advocate, or Voice Quote.
            </p>
          ) : (
            <div className="space-y-2 max-h-72 overflow-y-auto no-scrollbar">
              {logs.map((log) => (
                <div
                  key={log.id}
                  className="rounded-xl bg-white/[0.06] border border-white/10 p-2.5 text-[11.5px] space-y-1"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-extrabold text-white">{log.feature}</span>
                    <div className="flex items-center gap-1">
                      <Chip variant={log.error ? "red" : "ben"} dark sm>
                        {log.error ? "Error" : `${log.latency_ms}ms`}
                      </Chip>
                      {log.citations_verified ? (
                        <Chip variant="soft" dark sm>
                          Cited
                        </Chip>
                      ) : null}
                    </div>
                  </div>
                  <p className="text-white/70 truncate">{log.input_summary}</p>
                  <p className="text-[10.5px] text-white/45">{log.model}</p>
                </div>
              ))}
            </div>
          )}
        </GlassCard>
      </div>
    </PhoneShell>
  );
}
