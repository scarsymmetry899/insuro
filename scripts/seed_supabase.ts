/**
 * Idempotent Supabase seed script for Insuro.
 * Reads .env.local and seeds insurers, policies, policy_clauses, scenarios, and regulations.
 * Usage: npx tsx scripts/seed_supabase.ts
 */
import fs from "node:fs";
import path from "node:path";
import { createClient } from "@supabase/supabase-js";
import { ALL_SEED_POLICIES } from "../src/lib/demo/catalog";

function loadEnvLocal(): void {
  const envPath = path.resolve(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) {
    throw new Error(".env.local not found in workspace root");
  }
  const raw = fs.readFileSync(envPath, "utf8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let val = trimmed.slice(eq + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1);
    }
    if (!process.env[key]) {
      process.env[key] = val;
    }
  }
}

function inferSegment(category: string, insurerName: string): string {
  const lower = insurerName.toLowerCase();
  if (category === "life" || lower.includes("life")) return "life";
  if (
    lower.includes("niva bupa") ||
    lower.includes("star health") ||
    lower.includes("care health") ||
    lower.includes("aditya birla") ||
    lower.includes("manipalcigna")
  ) {
    return "standalone health";
  }
  return "general";
}

function extractOrigin(url: string): string | null {
  try {
    return new URL(url).origin;
  } catch {
    return null;
  }
}

const SCENARIO_SEEDS = [
  {
    key: "knee",
    label: "Knee replacement",
    category: "health",
    sample_bill: 420000,
    notes: "Unilateral total knee replacement with ₹8,000/day private room",
  },
  {
    key: "cataract",
    label: "Cataract surgery",
    category: "health",
    sample_bill: 48000,
    notes: "Day-care phacoemulsification cataract surgery with foldable IOL",
  },
  {
    key: "dengue",
    label: "Dengue hospitalisation",
    category: "health",
    sample_bill: 95000,
    notes: "5-day inpatient stay for dengue fever and platelet monitoring",
  },
  {
    key: "heart",
    label: "Heart angioplasty",
    category: "health",
    sample_bill: 380000,
    notes: "Coronary angioplasty with drug-eluting stent and ICU stay",
  },
  {
    key: "bike",
    label: "Two-wheeler accident repair",
    category: "motor",
    sample_bill: 24000,
    notes: "Own-damage front fork, fairing, and headlamp replacement",
  },
  {
    key: "trip_delay",
    label: "Flight delay (>3 hours)",
    category: "travel",
    sample_bill: 3000,
    notes: "Parametric domestic/international flight delay benefit",
  },
] as const;

const REGULATION_SEEDS = [
  {
    authority: "IRDAI",
    title: "IRDAI (Protection of Policyholders' Interests, Operations and Allied Matters of Insurers) Regulations, 2024",
    reference: "IRDAI/Reg/2024/PPI",
    excerpt:
      "Requires insurers to settle or communicate reasoned rejection within prescribed timelines, honour day-care procedures where listed, and provide clear grievance escalation details.",
    source_url: "https://irdai.gov.in/regulations",
    published_on: "2024-03-20",
  },
  {
    authority: "IRDAI",
    title: "IRDAI Master Circular on Health Insurance Business, 2024",
    reference: "IRDAI/HLT/CIR/2024/1",
    excerpt:
      "Mandates continuous renewal credit for waiting periods, cashless authorisation turnaround within 1 hour and final discharge approval within 3 hours, and moratorium rules after 60 months.",
    source_url: "https://irdai.gov.in/circulars",
    published_on: "2024-05-29",
  },
  {
    authority: "Government of India",
    title: "Insurance Ombudsman Rules, 2017 (as amended)",
    reference: "G.S.R. 413(E)",
    excerpt:
      "Allows policyholders to escalate unresolved claim rejections up to ₹50 lakh to the Insurance Ombudsman free of cost after 30 days from insurer grievance filing.",
    source_url: "https://www.cioins.co.in/",
    published_on: "2017-04-25",
  },
  {
    authority: "IRDAI",
    title: "Bima Bharosa (IGMS) Grievance Redressal Guidelines",
    reference: "IRDAI/CAD/GDL/2023",
    excerpt:
      "Insurers must register policyholder grievances on the Bima Bharosa portal and provide a reasoned written response within 14 days.",
    source_url: "https://bimabharosa.irdai.gov.in/",
    published_on: "2023-08-01",
  },
];

async function main() {
  loadEnvLocal();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  }

  const supabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // 1. Seed insurers (idempotent by name)
  const { data: existingInsurers, error: insReadErr } = await supabase
    .from("insurers")
    .select("id, name");
  if (insReadErr) throw new Error(`Failed reading insurers: ${insReadErr.message}`);

  const insurerMap = new Map<string, string>();
  for (const row of existingInsurers ?? []) {
    insurerMap.set(row.name, row.id);
  }

  const uniqueInsurers = new Map<string, { name: string; short_name: string; segment: string; website: string | null }>();
  for (const p of ALL_SEED_POLICIES) {
    if (!uniqueInsurers.has(p.insurer)) {
      uniqueInsurers.set(p.insurer, {
        name: p.insurer,
        short_name: p.insurer.split(" ").slice(0, 2).join(" "),
        segment: inferSegment(p.category, p.insurer),
        website: extractOrigin(p.source_url),
      });
    }
  }

  const insurersToInsert = Array.from(uniqueInsurers.values()).filter(
    (ins) => !insurerMap.has(ins.name)
  );
  if (insurersToInsert.length > 0) {
    const { data: insertedInsurers, error: insInsertErr } = await supabase
      .from("insurers")
      .insert(insurersToInsert)
      .select("id, name");
    if (insInsertErr) throw new Error(`Failed inserting insurers: ${insInsertErr.message}`);
    for (const row of insertedInsurers ?? []) {
      insurerMap.set(row.name, row.id);
    }
  }

  // 2. Seed policies (idempotent by name)
  const { data: existingPolicies, error: polReadErr } = await supabase
    .from("policies")
    .select("id, name");
  if (polReadErr) throw new Error(`Failed reading policies: ${polReadErr.message}`);

  const policyIdMap = new Map<string, string>();
  for (const row of existingPolicies ?? []) {
    policyIdMap.set(row.name, row.id);
  }

  const policiesToInsert = ALL_SEED_POLICIES.filter((p) => !policyIdMap.has(p.name)).map((p) => ({
    insurer_id: insurerMap.get(p.insurer) ?? null,
    name: p.name,
    display_name: p.display_name,
    category: p.category,
    sub_category: p.sub_category,
    uin: p.uin,
    default_sum_insured: p.default_sum_insured,
    premium_from: p.premium_from,
    source_url: p.source_url,
    fetched_at: p.fetched_at,
    version: p.version,
    page_count: p.page_count,
    clause_count: p.clause_count,
    insuro_score: p.insuro_score,
    verdict: p.verdict,
    is_demo_fictional: p.is_demo_fictional,
    status: "ready",
  }));

  if (policiesToInsert.length > 0) {
    const { data: insertedPolicies, error: polInsertErr } = await supabase
      .from("policies")
      .insert(policiesToInsert)
      .select("id, name");
    if (polInsertErr) throw new Error(`Failed inserting policies: ${polInsertErr.message}`);
    for (const row of insertedPolicies ?? []) {
      policyIdMap.set(row.name, row.id);
    }
  }

  // 3. Seed policy_clauses for policies that have clauses
  let clausesInserted = 0;
  for (const p of ALL_SEED_POLICIES) {
    if (!p.clauses || p.clauses.length === 0) continue;
    const dbPolicyId = policyIdMap.get(p.name);
    if (!dbPolicyId) continue;

    const { count: existingClauseCount, error: clauseCountErr } = await supabase
      .from("policy_clauses")
      .select("id", { count: "exact", head: true })
      .eq("policy_id", dbPolicyId);
    if (clauseCountErr) throw new Error(`Failed checking clauses for ${p.name}: ${clauseCountErr.message}`);

    if ((existingClauseCount ?? 0) === 0) {
      const rows = p.clauses.map((c, idx) => ({
        policy_id: dbPolicyId,
        clause_no: c.clause_no,
        heading: c.heading,
        page: c.page,
        text: c.text,
        type: c.type,
        group_name: c.group_name,
        severity: c.severity,
        title: c.title,
        quote: c.quote,
        explain_en: c.explain_en,
        explain_hi: c.explain_hi,
        explain_te: c.explain_te,
        why_it_matters: c.why_it_matters,
        params: c.params,
        sort_order: idx + 1,
      }));
      const { error: clErr } = await supabase.from("policy_clauses").insert(rows);
      if (clErr) throw new Error(`Failed inserting clauses for ${p.name}: ${clErr.message}`);
      clausesInserted += rows.length;
    }
  }

  // 4. Seed scenarios (upsert by key)
  const { error: scenErr } = await supabase
    .from("scenarios")
    .upsert([...SCENARIO_SEEDS], { onConflict: "key" });
  if (scenErr) throw new Error(`Failed upserting scenarios: ${scenErr.message}`);

  // 5. Seed regulations (idempotent by title)
  const { data: existingRegs, error: regReadErr } = await supabase
    .from("regulations")
    .select("id, title");
  if (regReadErr) throw new Error(`Failed reading regulations: ${regReadErr.message}`);

  const existingRegTitles = new Set((existingRegs ?? []).map((r) => r.title));
  const regsToInsert = REGULATION_SEEDS.filter((r) => !existingRegTitles.has(r.title));
  if (regsToInsert.length > 0) {
    const { error: regInsertErr } = await supabase.from("regulations").insert(regsToInsert);
    if (regInsertErr) throw new Error(`Failed inserting regulations: ${regInsertErr.message}`);
  }

  // Verify final counts
  const tables = ["insurers", "policies", "policy_clauses", "scenarios", "regulations"] as const;
  const counts: Record<string, number> = {};
  for (const table of tables) {
    const { count, error } = await supabase
      .from(table)
      .select("id", { count: "exact", head: true });
    if (error) throw new Error(`Count check failed for ${table}: ${error.message}`);
    counts[table] = count ?? 0;
  }

  console.log("Supabase seed complete:");
  console.log(`- catalog policies in code: ${ALL_SEED_POLICIES.length}`);
  console.log(`- clauses inserted this run: ${clausesInserted}`);
  console.log(`- table row counts:`, JSON.stringify(counts));
}

main().catch((err) => {
  console.error("Seed failed:", err instanceof Error ? err.message : err);
  process.exit(1);
});
