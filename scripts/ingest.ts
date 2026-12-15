/**
 * Batch policy ingestion script for Insuro.
 * Usage: npx tsx scripts/ingest.ts <path-to-pdf> "<Policy Name>" "<Insurer>"
 */
import fs from "node:fs";
import path from "node:path";
import { runIngestionPipeline } from "../src/lib/ingest/pipeline";

async function main() {
  const [, , pdfPath, name, insurer] = process.argv;
  if (!pdfPath) {
    console.error('Usage: npx tsx scripts/ingest.ts <pdfPath> "<Policy Name>" "<Insurer>"');
    process.exit(1);
  }
  const abs = path.resolve(pdfPath);
  const buffer = new Uint8Array(fs.readFileSync(abs));
  const res = await runIngestionPipeline({
    buffer,
    name: name || path.basename(abs, ".pdf"),
    insurer: insurer || "Public Insurer",
  });
  console.log(
    `Ingested ${res.policy.display_name}: score=${res.policy.insuro_score}, clauses=${res.policy.clause_count}, supabase=${res.persistedToSupabase}`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
