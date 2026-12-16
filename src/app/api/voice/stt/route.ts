import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const apiKey = process.env.SARVAM_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "SARVAM_API_KEY is not configured." },
      { status: 503 }
    );
  }

  try {
    const form = await req.formData();
    const audio = form.get("file");
    const languageCode = String(form.get("language") || "hi-IN");

    if (!(audio instanceof File) || audio.size === 0) {
      return NextResponse.json({ error: "Audio file is required." }, { status: 400 });
    }

    const upstream = new FormData();
    upstream.append("file", audio, audio.name || "recording.webm");
    upstream.append("model", "saarika:v2.5");
    upstream.append("language_code", languageCode);

    const res = await fetch("https://api.sarvam.ai/speech-to-text", {
      method: "POST",
      headers: {
        "api-subscription-key": apiKey,
      },
      body: upstream,
    });

    if (!res.ok) {
      const errText = await res.text();
      return NextResponse.json(
        { error: `Sarvam STT failed (${res.status}): ${errText.slice(0, 140)}` },
        { status: 502 }
      );
    }

    const data = await res.json();
    return NextResponse.json({
      transcript: data.transcript || "",
      language_code: data.language_code || languageCode,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "STT failed" },
      { status: 500 }
    );
  }
}
