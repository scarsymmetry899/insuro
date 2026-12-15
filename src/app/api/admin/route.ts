import { NextRequest, NextResponse } from "next/server";
import { getMemoryAiLogs } from "@/lib/ai/provider";
import { getSupabaseAdmin } from "@/lib/supabase/server";

interface DemoState {
  claimStep: number;
  delayPayoutTriggered: boolean;
  mandateStatus: "active" | "paused" | "cancelled";
  lastResetAt: string;
}

const DEMO_STATE: DemoState = {
  claimStep: 3,
  delayPayoutTriggered: false,
  mandateStatus: "active",
  lastResetAt: new Date().toISOString(),
};

function isAuthorized(req: NextRequest): boolean {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return true; // Open in local/demo mode if ADMIN_SECRET is unset
  const header = req.headers.get("x-admin-secret") || "";
  return header === secret;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let logs = getMemoryAiLogs();
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data } = await supabase
        .from("ai_logs")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(30);
      if (data && data.length > 0) {
        logs = data;
      }
    } catch {
      // Fallback to memory logs
    }
  }

  return NextResponse.json({
    state: DEMO_STATE,
    logs,
  });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { action } = (await req.json()) as { action?: string };

  if (action === "reset") {
    DEMO_STATE.claimStep = 3;
    DEMO_STATE.delayPayoutTriggered = false;
    DEMO_STATE.mandateStatus = "active";
    DEMO_STATE.lastResetAt = new Date().toISOString();
    return NextResponse.json({
      message: "Demo reset to Rohan baseline (CLM-2048 at step 3/5, mandate active).",
      state: DEMO_STATE,
    });
  }

  if (action === "advance_claim") {
    DEMO_STATE.claimStep = Math.min(5, DEMO_STATE.claimStep + 1);
    return NextResponse.json({
      message: `Claim CLM-2048 advanced to step ${DEMO_STATE.claimStep}/5.`,
      state: DEMO_STATE,
    });
  }

  if (action === "delay_payout") {
    DEMO_STATE.delayPayoutTriggered = true;
    return NextResponse.json({
      message: "Simulated parametric delay (>3h) payout of ₹500 triggered to rohan@okaxis.",
      state: DEMO_STATE,
    });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}
