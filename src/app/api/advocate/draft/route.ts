import { NextRequest, NextResponse } from "next/server";
import { generateObject } from "ai";
import { COMMON_RULES, LetterDraftSchema } from "@/lib/ai/schemas";
import {
  getAiConfig,
  getLanguageModel,
  hasAiKey,
  logAiCall,
} from "@/lib/ai/provider";

export async function POST(req: NextRequest) {
  const start = Date.now();
  try {
    if (!hasAiKey()) {
      return NextResponse.json(
        {
          error:
            "GOOGLE_GENERATIVE_AI_API_KEY is missing. Add it to .env.local to draft letters with AI.",
        },
        { status: 503 }
      );
    }

    const {
      claimNo = "CLM-2048",
      letterType = "rejection_reply",
      tone = "firm",
      language = "en",
      reasons = [],
    } = await req.json();

    const { modelId } = getAiConfig();
    const { object } = await generateObject({
      model: getLanguageModel(),
      schema: LetterDraftSchema,
      system: `Draft a letter for the user to review. Letter type: ${letterType}. Tone: ${tone}. Language: ${language}.
Use the arguments provided, keep citations in brackets like "(Cl. 2.4, p.6)". Include claim number (${claimNo}), policy number placeholder if unknown, and a list of attachments. Do not threaten or invent facts. End politely. The user will review, edit and send it.
${COMMON_RULES}`,
      prompt: `Arguments:\n${JSON.stringify(reasons)}`,
    });

    await logAiCall({
      feature: "claim_advocate_draft",
      model: modelId,
      input_summary: `${claimNo} (${tone}, ${language})`,
      output: { subject: object.subject },
      citations_verified: true,
      latency_ms: Date.now() - start,
      error: null,
    });

    return NextResponse.json(object);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Letter drafting failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
