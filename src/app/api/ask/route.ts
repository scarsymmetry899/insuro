import { NextRequest, NextResponse } from "next/server";
import { generateObject } from "ai";
import { AskAnswerSchema, COMMON_RULES } from "@/lib/ai/schemas";
import {
  getAiConfig,
  getLanguageModel,
  hasAiKey,
  logAiCall,
} from "@/lib/ai/provider";
import { verifyQuoteInText } from "@/lib/ai/verify";
import { DEMO_POLICIES } from "@/lib/demo/seedData";
import { getRuntimePolicies } from "@/lib/ingest/pipeline";

export async function POST(req: NextRequest) {
  const start = Date.now();
  try {
    const { question, language = "en" } = (await req.json()) as {
      question?: string;
      language?: "en" | "hi" | "te";
    };

    if (!question?.trim()) {
      return NextResponse.json({ error: "Please ask a question." }, { status: 400 });
    }

    if (!hasAiKey()) {
      return NextResponse.json(
        {
          error:
            "GOOGLE_GENERATIVE_AI_API_KEY is missing. Add it to .env.local to use Ask Insuro AI.",
        },
        { status: 503 }
      );
    }

    const policies = [...getRuntimePolicies(), ...DEMO_POLICIES];
    const clauses = policies.flatMap((p) =>
      p.clauses.map((c) => ({
        policy_name: p.display_name,
        clause_no: c.clause_no,
        page: c.page,
        title: c.title,
        text: c.text,
      }))
    );

    const { modelId } = getAiConfig();
    const { object } = await generateObject({
      model: getLanguageModel(),
      schema: AskAnswerSchema,
      system: `You are Ask Insuro, an AI insurance assistant for Bharat.
Answer in <= 3 sentences in the requested language (${language}) using ONLY the provided policy clauses.
Always include citations (clause_no, page, quote). If the clauses do not answer the question, say you don't know and set needs_human = true.
${COMMON_RULES}`,
      prompt: `Question: ${question}\n\nClauses:\n${JSON.stringify(clauses)}`,
    });

    const allText = clauses.map((c) => c.text).join("\n");
    const verified = object.citations.every(
      (c) => !c.quote || verifyQuoteInText(c.quote, allText)
    );

    await logAiCall({
      feature: "ask_insuro",
      model: modelId,
      input_summary: question.slice(0, 120),
      output: { language: object.language, needs_human: object.needs_human },
      citations_verified: verified,
      latency_ms: Date.now() - start,
      error: null,
    });

    return NextResponse.json(object);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ask Insuro failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
