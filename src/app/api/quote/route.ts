import { NextRequest, NextResponse } from "next/server";
import { generateObject } from "ai";
import { VoiceNeedsSchema } from "@/lib/ai/schemas";
import {
  getAiConfig,
  getLanguageModel,
  hasAiKey,
  logAiCall,
} from "@/lib/ai/provider";
import { ALL_SEED_POLICIES } from "@/lib/demo/catalog";

export async function POST(req: NextRequest) {
  const start = Date.now();
  try {
    const { transcript } = (await req.json()) as { transcript?: string };
    if (!transcript?.trim()) {
      return NextResponse.json({ error: "Please enter or speak your need." }, { status: 400 });
    }

    if (!hasAiKey()) {
      return NextResponse.json(
        {
          error:
            "GOOGLE_GENERATIVE_AI_API_KEY is missing. Add it to .env.local to run live Voice Quote AI.",
        },
        { status: 503 }
      );
    }

    const { modelId } = getAiConfig();
    const { object: needs } = await generateObject({
      model: getLanguageModel(),
      schema: VoiceNeedsSchema,
      system: `You are Insuro's voice advisor. The user speaks in Hindi, Telugu or English. Extract insurance needs from the transcript.
Return the detected language, the structured needs, and missing_fields that are truly required to recommend (ask at most one short follow-up question, in the user's language). Never ask for a phone number.`,
      prompt: transcript,
    });

    const targetCategory = needs.category || "health";
    const candidates = ALL_SEED_POLICIES.filter((p) => p.category === targetCategory);
    const pool = candidates.length > 0 ? candidates : ALL_SEED_POLICIES;

    // Rank by Insuro Score and fewer red flags
    const sorted = [...pool].sort(
      (a, b) => b.insuro_score - a.insuro_score || a.red_flag_count - b.red_flag_count
    );
    const recommended = sorted[0];

    const base = Math.round(recommended.premium_from * 0.8475);
    const gst = Math.round(base * 0.18);
    const finalPrice = base + gst;

    await logAiCall({
      feature: "voice_quote",
      model: modelId,
      input_summary: transcript.slice(0, 120),
      output: { category: targetCategory, recommended: recommended.id, finalPrice },
      citations_verified: true,
      latency_ms: Date.now() - start,
      error: null,
    });

    return NextResponse.json({
      needs,
      recommended,
      pricing: {
        base,
        gst,
        final_price: finalPrice,
        locked_until: new Date(Date.now() + 30 * 60 * 1000).toISOString(),
      },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Voice quote failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
