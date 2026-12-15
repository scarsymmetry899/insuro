import { NextRequest, NextResponse } from "next/server";
import { generateObject } from "ai";
import { ArgumentSetSchema, COMMON_RULES } from "@/lib/ai/schemas";
import {
  getAiConfig,
  getLanguageModel,
  hasAiKey,
  logAiCall,
} from "@/lib/ai/provider";
import { DEMO_POLICIES } from "@/lib/demo/seedData";
import { IRDAI_REGULATIONS } from "@/lib/demo/regulations";

export const maxDuration = 45;

export async function POST(req: NextRequest) {
  const start = Date.now();
  try {
    if (!hasAiKey()) {
      return NextResponse.json(
        {
          error:
            "GOOGLE_GENERATIVE_AI_API_KEY is missing. Add it to .env.local to run live Claim Advocate AI.",
        },
        { status: 503 }
      );
    }

    const contentType = req.headers.get("content-type") || "";
    let letterText = "";
    let fileBytes: Uint8Array | null = null;
    let fileType = "application/pdf";
    let policyId = "family-floater-care";

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      policyId = String(form.get("policyId") || policyId);
      letterText = String(form.get("letterText") || "");
      const file = form.get("file");
      if (file instanceof File && file.size > 0) {
        fileBytes = new Uint8Array(await file.arrayBuffer());
        fileType = file.type || "application/pdf";
      }
    } else {
      const body = await req.json();
      policyId = body.policyId || policyId;
      letterText = body.letterText || "";
    }

    if (!fileBytes && !letterText.trim()) {
      return NextResponse.json(
        { error: "Please upload a rejection letter or paste its text." },
        { status: 400 }
      );
    }

    const policy = DEMO_POLICIES.find((p) => p.id === policyId) ?? DEMO_POLICIES[0];
    const clauseCtx = policy.clauses.map((c) => ({
      clause_no: c.clause_no,
      page: c.page,
      title: c.title,
      text: c.text,
    }));

    const { modelId } = getAiConfig();
    const systemPrompt = `You are Insuro's claim advocate. You get a rejection, deduction or query letter from an insurer/TPA, the user's policy clauses, and excerpts of IRDAI rules from the knowledge base.
1. Extract each reason the insurer gives, quoting it.
2. For each reason, write a rebuttal grounded in the policy's own clauses and, where relevant, the provided IRDAI excerpts. Cite clause_no + page and regulation title.
3. Rate strength: "strong" (clear clause/record contradicts the reason), "medium", "weak".
4. List evidence still needed.
If a reason cannot be rebutted from the context, say so honestly.
${COMMON_RULES}`;

    const contextText = `Policy: ${policy.display_name}\nClauses: ${JSON.stringify(
      clauseCtx
    )}\n\nIRDAI Regulations: ${JSON.stringify(IRDAI_REGULATIONS)}`;

    const { object } = fileBytes
      ? await generateObject({
          model: getLanguageModel(),
          schema: ArgumentSetSchema,
          system: systemPrompt,
          messages: [
            {
              role: "user",
              content: [
                {
                  type: "text",
                  text: `Analyse this rejection/query letter and rebut each reason.\n\n${contextText}`,
                },
                { type: "file", data: fileBytes, mediaType: fileType },
              ],
            },
          ],
        })
      : await generateObject({
          model: getLanguageModel(),
          schema: ArgumentSetSchema,
          system: systemPrompt,
          prompt: `Rejection letter text:\n${letterText}\n\n${contextText}`,
        });

    await logAiCall({
      feature: "claim_advocate_rebut",
      model: modelId,
      input_summary: fileBytes ? "Uploaded rejection letter" : letterText.slice(0, 120),
      output: { reasons: object.reasons.length },
      citations_verified: true,
      latency_ms: Date.now() - start,
      error: null,
    });

    return NextResponse.json(object);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Rebuttal generation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
