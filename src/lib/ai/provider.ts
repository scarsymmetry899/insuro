import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { getSupabaseAdmin } from "@/lib/supabase/server";

export function getAiConfig() {
  const provider = process.env.AI_PROVIDER || "google";
  const modelId = process.env.AI_MODEL || "gemini-2.5-flash";
  const embeddingModelId = process.env.AI_EMBEDDING_MODEL || "text-embedding-004";
  return { provider, modelId, embeddingModelId };
}

export function hasAiKey(): boolean {
  const { provider } = getAiConfig();
  if (provider === "google") {
    return Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
  }
  if (provider === "openai") return Boolean(process.env.OPENAI_API_KEY);
  if (provider === "anthropic") return Boolean(process.env.ANTHROPIC_API_KEY);
  return Boolean(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
}

export function getLanguageModel() {
  const { modelId } = getAiConfig();
  const google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY || "",
  });
  return google(modelId);
}

export function getEmbeddingModel() {
  const { embeddingModelId } = getAiConfig();
  const google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY || "",
  });
  return google.textEmbeddingModel(embeddingModelId);
}

export interface AiLogEntry {
  id: string;
  feature: string;
  model: string;
  input_summary: string;
  output: unknown;
  citations_verified: boolean;
  latency_ms: number;
  error: string | null;
  created_at: string;
}

const MEMORY_AI_LOGS: AiLogEntry[] = [];

export function getMemoryAiLogs(): AiLogEntry[] {
  return [...MEMORY_AI_LOGS];
}

export async function logAiCall(entry: Omit<AiLogEntry, "id" | "created_at">) {
  const record: AiLogEntry = {
    ...entry,
    id: crypto.randomUUID(),
    created_at: new Date().toISOString(),
  };
  MEMORY_AI_LOGS.unshift(record);
  if (MEMORY_AI_LOGS.length > 100) MEMORY_AI_LOGS.pop();

  try {
    const supabase = getSupabaseAdmin();
    if (supabase) {
      await supabase.from("ai_logs").insert({
        feature: entry.feature,
        model: entry.model,
        input_summary: entry.input_summary,
        output: entry.output,
        citations_verified: entry.citations_verified,
        latency_ms: entry.latency_ms,
        error: entry.error,
      });
    }
  } catch {
    // Non-blocking logging
  }
}
