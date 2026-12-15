import { NextRequest, NextResponse } from "next/server";
import { generateObject } from "ai";
import { DocCheckSchema } from "@/lib/ai/schemas";
import {
  getAiConfig,
  getLanguageModel,
  hasAiKey,
  logAiCall,
} from "@/lib/ai/provider";

export const maxDuration = 45;

export async function POST(req: NextRequest) {
  const start = Date.now();
  try {
    const form = await req.formData();
    const file = form.get("file");
    const consent = form.get("consent") === "true";

    if (!consent) {
      return NextResponse.json(
        { error: "DPDP consent is required before checking claim documents." },
        { status: 400 }
      );
    }

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { error: "Please upload an image or PDF of your claim document." },
        { status: 400 }
      );
    }

    if (!hasAiKey()) {
      return NextResponse.json(
        {
          error:
            "GOOGLE_GENERATIVE_AI_API_KEY is missing. Add it to .env.local to run live Document Checker AI.",
        },
        { status: 503 }
      );
    }

    const bytes = new Uint8Array(await file.arrayBuffer());
    const mediaType = file.type || "image/jpeg";
    const { modelId } = getAiConfig();

    const { object } = await generateObject({
      model: getLanguageModel(),
      schema: DocCheckSchema,
      system:
        "You check Indian health insurance claim documents. For each uploaded page report: document_type, legibility (clear/blurry/unreadable), whether required pages seem missing, dates and names visible, and mismatches with the claim (e.g. bill date differs from discharge date). Also list bill line items that look like non-payable consumables. Do not guess unreadable text.",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: `Check this uploaded claim document (${file.name}).` },
            { type: "file", data: bytes, mediaType },
          ],
        },
      ],
    });

    await logAiCall({
      feature: "document_checker",
      model: modelId,
      input_summary: `${file.name} (${mediaType})`,
      output: object,
      citations_verified: true,
      latency_ms: Date.now() - start,
      error: null,
    });

    return NextResponse.json(object);
  } catch (err) {
    const message = err instanceof Error ? err.message : "Document check failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
