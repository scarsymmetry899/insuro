import type { ExtractedPage } from "./pdf";

export interface RawClause {
  clause_id: string;
  clause_no: string;
  heading: string;
  page: number;
  text: string;
}

const HEADING_RE =
  /^(?:(?:Section|Clause|Part|Article)\s+([A-Z0-9]+(?:\.[0-9]+)*)|([0-9]+(?:\.[0-9]+)+)|([0-9]+\.)\s+([A-Z][^\n]{3,70}))/i;

export function splitPagesIntoClauses(pages: ExtractedPage[]): RawClause[] {
  const raw: RawClause[] = [];
  let current: RawClause | null = null;
  let counter = 1;

  for (const p of pages) {
    const lines = p.text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    for (const line of lines) {
      const match = line.match(HEADING_RE);
      if (match && line.length < 110) {
        if (current && current.text.length >= 100) {
          raw.push(current);
          current = null;
        }
        const clauseNo = (match[1] || match[2] || match[3] || `${counter}`).replace(/\.$/, "");
        const heading = (match[4] || line).slice(0, 80);
        if (!current) {
          current = {
            clause_id: `c-${counter++}`,
            clause_no: clauseNo,
            heading,
            page: p.page,
            text: line,
          };
        } else {
          current.text += `\n${line}`;
        }
      } else {
        if (!current) {
          current = {
            clause_id: `c-${counter++}`,
            clause_no: `${p.page}.1`,
            heading: `Page ${p.page} Terms`,
            page: p.page,
            text: line,
          };
        } else {
          current.text += ` ${line}`;
        }

        // Split oversized clauses (> 1400 chars) so embeddings & LLM batches stay crisp
        if (current.text.length > 1400) {
          raw.push(current);
          current = null;
        }
      }
    }
  }

  if (current && current.text.trim().length > 30) {
    raw.push(current);
  }

  return raw.slice(0, 60); // Keep interactive ingestion fast & within serverless limits
}
