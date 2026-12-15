import { generateObject, embedMany } from "ai";
import {
  COMMON_RULES,
  ClauseBatchSchema,
  VerdictSchema,
} from "@/lib/ai/schemas";
import {
  getAiConfig,
  getEmbeddingModel,
  getLanguageModel,
  hasAiKey,
  logAiCall,
} from "@/lib/ai/provider";
import { extractFirstSentence, verifyQuoteInText } from "@/lib/ai/verify";
import { getSupabaseAdmin } from "@/lib/supabase/server";
import type { DemoClause, DemoPolicy } from "@/lib/demo/seedData";
import { extractPdfPages } from "./pdf";
import { splitPagesIntoClauses } from "./split";

const RUNTIME_POLICIES: DemoPolicy[] = [];

export function getRuntimePolicies(): DemoPolicy[] {
  return [...RUNTIME_POLICIES];
}

export function addRuntimePolicy(policy: DemoPolicy) {
  const idx = RUNTIME_POLICIES.findIndex((p) => p.id === policy.id);
  if (idx >= 0) RUNTIME_POLICIES[idx] = policy;
  else RUNTIME_POLICIES.unshift(policy);
}

export interface IngestInput {
  buffer: Uint8Array;
  name: string;
  insurer?: string;
  category?: DemoPolicy["category"];
  sumInsured?: number;
  sourceUrl?: string;
  uin?: string;
}

export async function runIngestionPipeline(input: IngestInput): Promise<{
  policy: DemoPolicy;
  usedOcr: boolean;
  persistedToSupabase: boolean;
}> {
  if (!hasAiKey()) {
    throw new Error(
      "GOOGLE_GENERATIVE_AI_API_KEY is missing. Add it to .env.local to run live AI policy X-ray."
    );
  }

  const start = Date.now();
  const { pages, usedOcr } = await extractPdfPages(input.buffer);
  const rawClauses = splitPagesIntoClauses(pages);
  if (rawClauses.length === 0) {
    throw new Error("No readable clauses were found in this PDF.");
  }

  const model = getLanguageModel();
  const { modelId } = getAiConfig();

  // Classify in batches of 12
  const classifiedClauses: DemoClause[] = [];
  const policyId = `pol-${Date.now().toString(36)}`;

  for (let i = 0; i < rawClauses.length; i += 12) {
    const batch = rawClauses.slice(i, i + 12);
    const { object } = await generateObject({
      model,
      schema: ClauseBatchSchema,
      system: `You are Insuro's policy analyst. You read clauses from an Indian insurance policy wording and sort each clause.
For each clause decide:
- type: "benefit" (what is covered or paid), "red_flag" (limits, caps, co-pay, waiting periods, exclusions, deductions, deadlines or terms that can reduce or deny a claim), "fine_print" (neutral but important terms such as free-look, grace period, portability, renewal), or "other".
- severity (red flags only): "high" (can cut a large share of a claim or deny it), "medium", "low".
- group_name: short group such as hospitalisation, day_care, restoration, room_rent, sub_limit, copay, waiting_period, exclusion, consumables, depreciation, intimation, reasonable_charges, renewal, free_look, portability.
- params: structured values found in the clause (percentages, amounts, days, ages) for payout calculations.
- title: max 6 words. quote: exact sentence or phrase from the clause text.
- explain_en, explain_hi, explain_te: one plain-language sentence each. why_it_matters: one concrete example.
${COMMON_RULES}`,
      prompt: JSON.stringify(
        batch.map((c) => ({
          clause_id: c.clause_id,
          clause_no: c.clause_no,
          page: c.page,
          text: c.text,
        }))
      ),
    });

    for (const item of object.clauses) {
      const src = batch.find((b) => b.clause_id === item.clause_id);
      if (!src || item.type === "other") continue;

      const quoteVerified = verifyQuoteInText(item.quote, src.text);
      const safeQuote = quoteVerified ? item.quote : extractFirstSentence(src.text);

      classifiedClauses.push({
        id: `${policyId}-${src.clause_id}`,
        policy_id: policyId,
        clause_no: src.clause_no,
        heading: src.heading,
        page: src.page,
        text: src.text,
        type: item.type,
        group_name: item.group_name,
        severity: item.type === "red_flag" ? item.severity ?? "medium" : null,
        title: item.title,
        quote: safeQuote,
        explain_en: item.explain_en,
        explain_hi: item.explain_hi,
        explain_te: item.explain_te,
        why_it_matters: item.why_it_matters ?? "",
        params: item.params ?? {},
      });
    }
  }

  const benefitCount = classifiedClauses.filter((c) => c.type === "benefit").length;
  const redFlags = classifiedClauses.filter((c) => c.type === "red_flag");
  const fineCount = classifiedClauses.filter((c) => c.type === "fine_print").length;

  const highFlags = redFlags.filter((c) => c.severity === "high").length;
  const medFlags = redFlags.filter((c) => c.severity === "medium").length;
  const rawScore = 82 + Math.min(12, benefitCount) - highFlags * 7 - medFlags * 3;
  const insuroScore = Math.max(35, Math.min(96, rawScore));

  let verdict = `Score ${insuroScore}: ${redFlags.length} catches found`;
  try {
    const vRes = await generateObject({
      model,
      schema: VerdictSchema,
      prompt: `Summarise an Indian insurance policy with ${benefitCount} benefits, ${redFlags.length} red flags (${highFlags} high severity), ${fineCount} fine print items, and Insuro Score ${insuroScore}/100 into ONE short verdict line (max 6 words, e.g. "Good, with 5 catches").`,
    });
    verdict = vRes.object.verdict;
  } catch {
    // Keep fallback verdict
  }

  const policy: DemoPolicy = {
    id: policyId,
    name: input.name,
    display_name: input.name,
    insurer: input.insurer || "Uploaded Policy",
    category: input.category || "health",
    sub_category: "uploaded",
    uin: input.uin || "USER-UPLOAD",
    default_sum_insured: input.sumInsured || 500000,
    premium_from: 14000,
    source_url: input.sourceUrl || "User uploaded PDF",
    fetched_at: new Date().toISOString().slice(0, 10),
    version: "Uploaded",
    page_count: pages.length,
    clause_count: classifiedClauses.length,
    insuro_score: insuroScore,
    verdict,
    benefit_count: benefitCount,
    red_flag_count: redFlags.length,
    fine_print_count: fineCount,
    is_demo_fictional: false,
    icon_3d: "/3d/shield.png",
    clauses: classifiedClauses,
  };

  addRuntimePolicy(policy);

  // Optional embeddings + Supabase persistence
  let persistedToSupabase = false;
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      let embeddings: number[][] = [];
      try {
        const embRes = await embedMany({
          model: getEmbeddingModel(),
          values: classifiedClauses.map((c) => `${c.heading}: ${c.text}`),
        });
        embeddings = embRes.embeddings;
      } catch {
        embeddings = [];
      }

      const { data: insertedPolicy, error: polErr } = await supabase
        .from("policies")
        .insert({
          name: policy.name,
          display_name: policy.display_name,
          category: policy.category,
          sub_category: policy.sub_category,
          uin: policy.uin,
          default_sum_insured: policy.default_sum_insured,
          premium_from: policy.premium_from,
          source_url: policy.source_url,
          fetched_at: new Date().toISOString(),
          version: policy.version,
          page_count: policy.page_count,
          clause_count: policy.clause_count,
          insuro_score: policy.insuro_score,
          verdict: policy.verdict,
          status: "ready",
        })
        .select("id")
        .single();

      if (!polErr && insertedPolicy?.id) {
        const rows = classifiedClauses.map((c, idx) => ({
          policy_id: insertedPolicy.id,
          clause_no: c.clause_no,
          heading: c.heading,
          page: c.page,
          text: c.text,
          embedding: embeddings[idx] ?? null,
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
          sort_order: idx,
        }));
        await supabase.from("policy_clauses").insert(rows);
        persistedToSupabase = true;
      }
    } catch {
      // Runtime store still holds the policy
    }
  }

  await logAiCall({
    feature: "policy_ingest_xray",
    model: modelId,
    input_summary: `${input.name} (${pages.length} pages, ${rawClauses.length} raw clauses)`,
    output: {
      score: insuroScore,
      benefits: benefitCount,
      red_flags: redFlags.length,
      fine_print: fineCount,
      usedOcr,
    },
    citations_verified: true,
    latency_ms: Date.now() - start,
    error: null,
  });

  return { policy, usedOcr, persistedToSupabase };
}
