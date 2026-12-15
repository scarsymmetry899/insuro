import { extractText } from "unpdf";
import { generateText } from "ai";
import { getLanguageModel, hasAiKey } from "@/lib/ai/provider";

export interface ExtractedPage {
  page: number;
  text: string;
}

export async function extractPdfPages(buffer: Uint8Array): Promise<{
  pages: ExtractedPage[];
  usedOcr: boolean;
}> {
  try {
    const result = await extractText(buffer, { mergePages: false });
    const rawPages = Array.isArray(result.text) ? result.text : [String(result.text || "")];
    const pages: ExtractedPage[] = rawPages
      .map((t, idx) => ({ page: idx + 1, text: String(t || "").trim() }))
      .filter((p) => p.text.length > 0);

    const totalChars = pages.reduce((acc, p) => acc + p.text.length, 0);
    if (totalChars > 250) {
      return { pages, usedOcr: false };
    }
  } catch {
    // Fall through to multimodal OCR if text extraction fails
  }

  // Vision/OCR fallback via multimodal LLM for scanned PDFs
  if (!hasAiKey()) {
    throw new Error(
      "Scanned PDF detected (no text layer), and GOOGLE_GENERATIVE_AI_API_KEY is not configured for OCR."
    );
  }

  const { text } = await generateText({
    model: getLanguageModel(),
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Extract all text from this insurance document accurately, preserving page markers as [PAGE 1], [PAGE 2], etc. and all clause numbers and headings.",
          },
          {
            type: "file",
            data: buffer,
            mediaType: "application/pdf",
          },
        ],
      },
    ],
  });

  const chunks = text.split(/\[PAGE\s+(\d+)\]/i);
  const ocrPages: ExtractedPage[] = [];
  if (chunks.length > 1) {
    for (let i = 1; i < chunks.length; i += 2) {
      const pageNum = Number(chunks[i]) || ocrPages.length + 1;
      const body = (chunks[i + 1] || "").trim();
      if (body) ocrPages.push({ page: pageNum, text: body });
    }
  } else if (text.trim()) {
    ocrPages.push({ page: 1, text: text.trim() });
  }

  return { pages: ocrPages, usedOcr: true };
}
