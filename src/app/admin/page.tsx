"use client";

import React, { useState } from "react";
import { RotateCcw, FastForward, Zap, Activity } from "lucide-react";
import { PhoneShell } from "@/components/ui/PhoneShell";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";

export default function AdminPage() {
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const handleAction = async (action: string) => {
    setStatusMsg(`Action "${action}" triggered (demo mode).`);
  };

  return (
    <PhoneShell theme="dark">
      <ScreenHeader dark title="Insuro Admin" subtitle="Demo & AI Logs" backHref="/" />

      <div className="space-y-3 mb-4">
        <GlassCard dark className="space-y-2.5">
          <p className="eyebrow text-[10px] font-extrabold uppercase tracking-[0.14em] text-aqua-light">
            Demo controls
          </p>
          <Button variant="aqua" onClick={() => void handleAction("Reset demo")}>
            <RotateCcw size={16} /> Reset demo (Rohan + CLM-2048)
          </Button>
          <div className="grid grid-cols-2 gap-2.5">
            <Button variant="dsec" onClick={() => void handleAction("Advance claim")}>
              <FastForward size={15} /> Advance claim
            </Button>
            <Button variant="dsec" onClick={() => void handleAction("Trigger delay payout")}>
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
              <p className="text-[13.5px] font-extrabold text-white">AI Logs</p>
            </div>
            <Chip variant="soft" dark sm>
              Live in Phase 1+
            </Chip>
          </div>
          <p className="text-[12px] text-white/65">
            Real AI calls (clause classification, Claim Helper, Claim Advocate, Ask Insuro) will log model, latency, and citation verification here.
          </p>
        </GlassCard>
      </div>
    </PhoneShell>
  );
}
