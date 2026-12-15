# 08 · Policy Ingestion (Policy Library)

Goal: a library of Indian insurance policies whose clauses have been read, split, embedded and sorted by AI into **benefits**, **red flags** and **fine print**, each with its source.

## Honesty note (show in the app)
> "Library is growing; always verify with the insurer's latest wording."

- There is **no single public API** that serves every Indian insurer's policy wordings. The library is built by collecting publicly published documents insurer by insurer, so coverage is partial and grows over time.
- Never claim the library contains "all" Indian policies. Show the real count of ingested wordings.
- Insurers revise wordings; store and display the fetch date and version, and link to the source.

## Pipeline
1. **Insurer list.** Start from IRDAI's published list of registered insurers (life, general, standalone health). Store in \`insurers\`. TODO: record the exact IRDAI page URL used and the date accessed.
2. **Collect documents.** For each insurer, collect publicly available **policy wording PDFs** and the one-page **Customer Information Sheet (CIS)** for products in each category. Respect each site's terms and robots rules; download politely (rate-limited); keep the source URL.
3. **Store** the original PDF in the \`policy-docs\` bucket; record \`source_url\`, \`fetched_at\`, \`version\`, and the **UIN** if printed on the document.
4. **Extract text per page** (e.g. \`pdfjs-dist\`, \`unpdf\` or \`pdf-parse\`), keeping page numbers. If a page has no text layer, send it to the vision model for OCR.
5. **Split into clauses.** Split on numbered headings (e.g. "3.2", "Section B.1") and clause titles; keep the heading, clause number and page. Target chunks of roughly a paragraph to a page; merge tiny fragments.
6. **Embed** each clause and store in \`policy_clauses.embedding\` (dimension must match the column; see 04_DATA_MODEL).
7. **Classify** with the LLM using the clause-classification prompt and schema in [05_AI_PROMPTS.md](05_AI_PROMPTS.md). Verify quotes against the clause text.
8. **Score**: compute benefit / red-flag / fine-print counts and the Insuro Score; write a one-line verdict.
9. **Scenario values**: extract structured \`params\` (room-rent %, co-pay %, sub-limits, waiting periods) so Real Cover Value can be computed deterministically.
10. **Status**: \`queued → processing → ready | failed\`, surfaced in the "Add PDF / URL" progress UI.

Implementation: a script (\`scripts/ingest.ts\`) for batch seeding, and an API route (\`app/api/ingest/route.ts\`) for the live "Add PDF / URL" button. Long documents may exceed serverless time limits; process in batches or use background jobs, and show progress.

## Demo seed: 40–60 real public wordings
Target mix (adjust to what is actually available publicly):

| Category | Target count |
|---|---|
| Health (individual, family floater, senior, top-up, critical illness) | 15–20 |
| Motor (car, two-wheeler; comprehensive, TP, OD, add-ons) | 8–12 |
| Life (term, endowment, ULIP) | 6–8 |
| Travel (domestic, international) | 4–6 |
| Personal accident | 3–4 |
| Home | 2–3 |
| Shop / SME | 2–3 |
| Cyber | 1–2 |

Must include: a **₹5L family floater health wording** for Rohan's demo policy (Family Floater Care in the mockups is a fictional name; in the app either use the real product's name with its source, or clearly label a fictional sample), plus 2 comparable ₹5L health policies for the compare screen.

Keep a \`data/seed_policies.csv\` manifest: insurer, product, category, source_url, fetched_at, uin, local file. Do not commit insurer PDFs if their terms disallow redistribution; link to the source instead.

## Regulatory knowledge base (for Claim Advocate)
Collect a small set of public IRDAI regulations/guidelines relevant to claim settlement timelines, grievance redressal and the Insurance Ombudsman, with title, reference and source URL, into \`regulations\`. TODO: confirm the exact documents.

## Quality checks
- [ ] Every policy has a source URL and fetch date.
- [ ] Spot-check 5 policies: are the top red flags correct and quoted exactly?
- [ ] Clause page numbers match the PDF.
- [ ] Hindi/Telugu explanations render correctly.
