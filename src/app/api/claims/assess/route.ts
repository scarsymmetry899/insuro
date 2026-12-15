import { NextRequest, NextResponse } from "next/server";
import { generateObject } from "ai";
import { COMMON_RULES, ClaimAssessmentSchema } from "@/lib/ai/schemas";
import {
  getAiConfig,
  getLanguageModel,
  hasAiKey,
  logAiCall,
} from "@/lib/ai/provider";
import { verifyQuoteInText } from "@/lib/ai/verify";
import { DEMO_POLICIES, DEMO_ROHAN } from "@/lib/demo/seedData";
import { getRuntimePolicies } from "@/lib/ingest/pipeline";

export async function POST(req: NextRequest) {
  const start = Date.now();
  try {
    const { description, policyId } = (await req.json()) as {
      description?: string;
      policyId?: string;
    };

    if (!description || !description.trim()) {
      return NextResponse.json(
        { error: "Please describe what happened." },
        { status: 400 }
      );
    }

    if (!hasAiKey()) {
      return NextResponse.json(
        {
          error:
            "GOOGLE_GENERATIVE_AI_API_KEY is missing. Add it to .env.local to run live Claim Helper AI.",
        },
        { status: 503 }
      );
    }

    const allPolicies = [...getRuntimePolicies(), ...DEMO_POLICIES];
    const targetPolicy =
      allPolicies.find((p) => p.id === policyId) ?? DEMO_POLICIES[0];

    const clauseContext = targetPolicy.clauses.map((c) => ({
      clause_no: c.clause_no,
      page: c.page,
      type: c.type,
      title: c.title,
      text: c.text,
      params: c.params,
    }));

    const { modelId } = getAiConfig();
    const { object } = await generateObject({
      model: getLanguageModel(),
      schema: ClaimAssessmentSchema,
      system: `You are Insuro's claim helper. The user describes a problem in English, Hindi, Telugu or a mix.
You get: the user's message, their saved policy (${targetPolicy.display_name}, Sum Insured ₹${targetPolicy.default_sum_insured}), family members (${JSON.stringify(DEMO_ROHAN.family)}), and the policy's clauses.
Return:
- matched_policy_id ("${targetPolicy.id}") and insured_person if identifiable.
- covered: "yes" | "no" | "partly" | "unknown", with a one-line reason and citations.
- payout_estimate: use the clause params; list each deduction. If the bill amount is unknown, estimate from typical Indian hospital costs and say so.
- included[], not_included[], watchouts[] (waiting periods, intimation deadlines, network rules).
- best_way: cashless or reimbursement, ordered steps, who to notify and by when.
- checklist[]: documents needed for this claim.
- confidence 0-1 and needs_human.
${COMMON_RULES}`,
      prompt: `User message: ${description}\n\nPolicy clauses:\n${JSON.stringify(clauseContext)}`,
    });

    const allText = targetPolicy.clauses.map((c) => c.text).join("\n");
    const citationsVerified = object.citations.every(
      (c) => !c.quote || verifyQuoteInText(c.quote, allText)
    );

    await logAiCall({
      feature: "claim_helper",
      model: modelId,
      input_summary: description.slice(0, 140),
      output: {
        covered: object.covered,
        payout_estimate: object.payout_estimate,
        confidence: object.confidence,
      },
      citations_verified: citationsVerified,
      latency_ms: Date.now() - start,
      error: null,
    });

    return NextResponse.json({
      assessment: object,
      policy_name: targetPolicy.display_name,
      citations_verified: citationsVerified,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Claim assessment failed.";
    await logAiCall({
      feature: "claim_helper",
      model: getAiConfig().modelId,
      input_summary: "claim_helper_error",
      output: null,
      citations_verified: false,
      latency_ms: Date.now() - start,
      error: message,
    });
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
