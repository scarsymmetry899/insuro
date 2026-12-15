import { NextRequest, NextResponse } from "next/server";
import { runIngestionPipeline } from "@/lib/ingest/pipeline";
import type { DemoPolicy } from "@/lib/demo/seedData";

export const maxDuration = 60;

export async function POST(req: NextRequest) {
  try {
    const contentType = req.headers.get("content-type") || "";
    let buffer: Uint8Array | null = null;
    let name = "Uploaded Policy";
    let insurer = "Uploaded Insurer";
    let category: DemoPolicy["category"] = "health";
    let sumInsured = 500000;
    let sourceUrl = "";
    let consent = false;

    if (contentType.includes("multipart/form-data")) {
      const form = await req.formData();
      consent = form.get("consent") === "true";
      name = String(form.get("name") || "").trim() || name;
      insurer = String(form.get("insurer") || "").trim() || insurer;
      category = (String(form.get("category") || "health") as DemoPolicy["category"]);
      sumInsured = Number(form.get("sumInsured") || 500000);
      sourceUrl = String(form.get("url") || "").trim();

      const file = form.get("file");
      if (file instanceof File && file.size > 0) {
        buffer = new Uint8Array(await file.arrayBuffer());
        if (name === "Uploaded Policy") {
          name = file.name.replace(/\.pdf$/i, "");
        }
      } else if (sourceUrl) {
        const res = await fetch(sourceUrl);
        if (!res.ok) {
          return NextResponse.json(
            { error: `Could not fetch PDF from URL (HTTP ${res.status}).` },
            { status: 400 }
          );
        }
        buffer = new Uint8Array(await res.arrayBuffer());
      }
    } else {
      const body = await req.json();
      consent = Boolean(body.consent);
      sourceUrl = String(body.url || "").trim();
      name = String(body.name || "").trim() || "URL Policy";
      insurer = String(body.insurer || "").trim() || insurer;
      category = (body.category as DemoPolicy["category"]) || "health";
      sumInsured = Number(body.sumInsured || 500000);

      if (sourceUrl) {
        const res = await fetch(sourceUrl);
        if (!res.ok) {
          return NextResponse.json(
            { error: `Could not fetch PDF from URL (HTTP ${res.status}).` },
            { status: 400 }
          );
        }
        buffer = new Uint8Array(await res.arrayBuffer());
      }
    }

    if (!consent) {
      return NextResponse.json(
        { error: "DPDP consent is required before processing a document." },
        { status: 400 }
      );
    }

    if (!buffer || buffer.byteLength === 0) {
      return NextResponse.json(
        { error: "Please provide a valid PDF file or public PDF URL." },
        { status: 400 }
      );
    }

    const result = await runIngestionPipeline({
      buffer,
      name,
      insurer,
      category,
      sumInsured,
      sourceUrl,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Ingestion failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
