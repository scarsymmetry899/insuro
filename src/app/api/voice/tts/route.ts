import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { text, language = "en" } = (await req.json()) as {
    text?: string;
    language?: "en" | "hi" | "te";
  };

  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey || !text?.trim()) {
    return NextResponse.json({ fallback: "browser" });
  }

  const targetLanguageCode =
    language === "hi" ? "hi-IN" : language === "te" ? "te-IN" : "en-IN";

  try {
    const res = await fetch("https://api.sarvam.ai/text-to-speech", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "api-subscription-key": apiKey,
      },
      body: JSON.stringify({
        inputs: [text.slice(0, 480)],
        target_language_code: targetLanguageCode,
        speaker: "anushka",
        model: "bulbul:v2",
      }),
    });

    if (!res.ok) {
      return NextResponse.json({ fallback: "browser" });
    }

    const data = await res.json();
    const audioBase64 = data?.audios?.[0] ?? null;
    return NextResponse.json(
      audioBase64 ? { provider: "sarvam", audioBase64 } : { fallback: "browser" }
    );
  } catch {
    return NextResponse.json({ fallback: "browser" });
  }
}
