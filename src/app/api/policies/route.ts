import { NextResponse } from "next/server";
import { ALL_SEED_POLICIES } from "@/lib/demo/catalog";
import { getRuntimePolicies } from "@/lib/ingest/pipeline";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export async function GET() {
  const runtime = getRuntimePolicies();
  let uploadedPolicies: typeof ALL_SEED_POLICIES = [];

  const seedNames = new Set(ALL_SEED_POLICIES.map((p) => p.name.toLowerCase()));

  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data } = await supabase
        .from("policies")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(150);
      if (data && data.length > 0) {
        uploadedPolicies = data
          .filter((p) => !seedNames.has(String(p.name || "").toLowerCase()))
          .map((p) => ({
            id: p.id,
            name: p.name,
            display_name: p.display_name || p.name,
            insurer: "Uploaded / Public Wording",
            category: p.category,
            sub_category: p.sub_category || "",
            uin: p.uin || "",
            default_sum_insured: Number(p.default_sum_insured || 500000),
            premium_from: Number(p.premium_from || 12000),
            source_url: p.source_url || "",
            fetched_at: (p.fetched_at || "").slice(0, 10),
            version: p.version || "v1",
            page_count: p.page_count || 1,
            clause_count: p.clause_count || 0,
            insuro_score: p.insuro_score || 75,
            verdict: p.verdict || "Analysed",
            benefit_count: 0,
            red_flag_count: 0,
            fine_print_count: 0,
            is_demo_fictional: Boolean(p.is_demo_fictional),
            icon_3d: "/3d/shield.png",
            clauses: [],
          }));
      }
    } catch {
      // Fallback to runtime + seed catalog
    }
  }

  const merged = [...runtime, ...uploadedPolicies, ...ALL_SEED_POLICIES];
  const unique = Array.from(new Map(merged.map((p) => [p.id, p])).values());

  return NextResponse.json({
    policies: unique,
    total: unique.length,
    honesty_note: "Library is growing; always verify with the insurer's latest wording.",
  });
}
