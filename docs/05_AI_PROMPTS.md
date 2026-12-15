# 05 · AI Prompts and Output Schemas

All AI calls go through the Vercel AI SDK. Use **structured output** (\`generateObject\` with a Zod schema) for anything the UI renders as data. Every user-facing statement about cover must carry a citation (\`clause_no\` + \`page\`) that the server verifies against stored clause text.

Common rules appended to every system prompt:

\`\`\`text
RULES
- Use only the policy text, user documents and regulation excerpts provided in the context. Never use outside knowledge to state what a policy covers.
- Every factual point must cite clause_no and page from the context. Copy quotes exactly from the source text.
- If the context does not answer the question, say you don't know and set needs_human = true. Never guess cover, payouts or legal outcomes.
- Amounts are estimates; mark them as estimates.
- This is not financial or legal advice.
- Write plain language a first-time insurance buyer understands. Keep each explanation to one sentence.
- When asked for Hindi or Telugu, write natural spoken Hindi (Devanagari) or Telugu, keeping official terms (e.g. "co-pay", "sum insured") understandable.
\`\`\`

---

## 1. Clause classification (ingestion / X-ray)

**System**
\`\`\`text
You are Insuro's policy analyst. You read clauses from an Indian insurance policy wording and sort each clause.
For each clause decide:
- type: "benefit" (what is covered or paid), "red_flag" (limits, caps, co-pay, waiting periods, exclusions, deductions, deadlines or terms that can reduce or deny a claim), "fine_print" (neutral but important terms such as free-look, grace period, portability, renewal), or "other".
- severity (red flags only): "high" (can cut a large share of a claim or deny it), "medium", "low".
- group_name: a short group such as hospitalisation, day_care, restoration, room_rent, sub_limit, copay, waiting_period, exclusion, consumables, depreciation, intimation, reasonable_charges, renewal, free_look, portability.
- params: structured values found in the clause (percentages, amounts, days, ages) for payout calculations.
- title: max 6 words. quote: the exact sentence or phrase that supports the label.
- explain_en, explain_hi, explain_te: one plain-language sentence each. why_it_matters: one concrete example.
<RULES>
\`\`\`

**Zod schema**
\`\`\`ts
import { z } from "zod";
export const ClauseLabel = z.object({
  clause_id: z.string(),
  type: z.enum(["benefit", "red_flag", "fine_print", "other"]),
  severity: z.enum(["high", "medium", "low"]).nullable(),
  group_name: z.string(),
  title: z.string(),
  quote: z.string(),
  params: z.record(z.union([z.number(), z.string(), z.boolean()])).default({}),
  explain_en: z.string(),
  explain_hi: z.string(),
  explain_te: z.string(),
  why_it_matters: z.string().nullable(),
});
export const ClauseBatch = z.object({ clauses: z.array(ClauseLabel) });
\`\`\`
Send clauses in batches (e.g. 10–20) with their \`clause_no\` and \`page\`. After the model returns, verify \`quote\` ⊂ clause text (normalise whitespace/case); if not found, replace the quote with the clause's first sentence or drop the label.

**X-ray verdict**: a second small call summarises counts into one line ("Good, with 5 catches") using the same rules.

---

## 2. Real Cover Value (deterministic + AI explanation)
1. Code loads the policy's red-flag \`params\` and the scenario bill.
2. Code applies deductions in order: room-rent proportionate deduction → sub-limits → non-payable consumables → co-pay → sum-insured cap. Each step records the clause that caused it.
3. AI only writes the plain-language explanation of the computed steps; it never computes the numbers.

Proportionate deduction example: if room chosen / room cap < 1 is false, associated charges are paid in the ratio cap ÷ chosen (follow the wording's own definition of which charges are proportionate).

---

## 3. Claim Helper

**System**
\`\`\`text
You are Insuro's claim helper. The user describes a problem in English, Hindi, Telugu or a mix.
You get: the user's message, their saved policies, and the most relevant clauses of the matching policy (retrieved by similarity).
Return:
- matched_policy_id and insured person if identifiable.
- covered: "yes" | "no" | "partly" | "unknown", with a one-line reason and citations.
- payout_estimate: use the clause params; list each deduction. If the bill amount is unknown, estimate from the scenario and say so.
- included[], not_included[], watchouts[] (waiting periods, intimation deadlines, network rules).
- best_way: cashless or reimbursement, ordered steps, who to notify and by when.
- checklist[]: documents needed for this claim.
- confidence 0-1 and needs_human.
If no saved policy matches, say so and suggest adding the policy.
<RULES>
\`\`\`

**Zod schema**
\`\`\`ts
const Citation = z.object({ clause_no: z.string().nullable(), page: z.number().nullable(), quote: z.string().nullable() });
export const ClaimAssessment = z.object({
  matched_policy_id: z.string().nullable(),
  insured_person: z.string().nullable(),
  language: z.enum(["en", "hi", "te", "mixed"]),
  covered: z.enum(["yes", "no", "partly", "unknown"]),
  covered_reason: z.string(),
  citations: z.array(Citation),
  bill_amount: z.number().nullable(),
  payout_estimate: z.number().nullable(),
  user_may_pay: z.number().nullable(),
  deductions: z.array(z.object({ label: z.string(), amount: z.number(), citation: Citation.nullable() })),
  included: z.array(z.string()),
  not_included: z.array(z.string()),
  watchouts: z.array(z.object({ text: z.string(), citation: Citation.nullable() })),
  best_way: z.object({ route: z.enum(["cashless", "reimbursement", "either"]), steps: z.array(z.string()) }),
  checklist: z.array(z.object({ document: z.string(), required: z.boolean() })),
  answer_text: z.string(),          // short reply in the user's language
  confidence: z.number().min(0).max(1),
  needs_human: z.boolean(),
});
\`\`\`

### Document checker (vision)
\`\`\`text
You check claim documents. For each uploaded page report: document type, legibility (clear/blurry/unreadable), whether required pages seem missing, dates and names visible, and mismatches with the claim (e.g. bill date differs from discharge date). Also list bill line items that look like non-payable consumables only if the policy context says so. Do not guess unreadable text.
\`\`\`
\`\`\`ts
export const DocCheck = z.object({
  pages: z.array(z.object({
    page: z.number(),
    document_type: z.string(),
    legibility: z.enum(["clear", "blurry", "unreadable"]),
    issues: z.array(z.object({ type: z.enum(["blurry", "missing_page", "date_mismatch", "name_mismatch", "excluded_item", "other"]), detail: z.string() })),
  })),
  overall: z.enum(["passed", "fix_needed"]),
});
\`\`\`

---

## 4. Claim Advocate

### 4a. Argument builder
**System**
\`\`\`text
You are Insuro's claim advocate. You get a rejection, deduction or query letter from an insurer/TPA, the user's policy clauses, claim facts and documents, and excerpts of IRDAI rules from the knowledge base.
1. Extract each reason the insurer gives, quoting it.
2. For each reason, write a rebuttal grounded in the policy's own clauses and, where relevant, the provided IRDAI excerpts. Cite clause_no + page and regulation title.
3. Rate strength: "strong" (clear clause/record contradicts the reason), "medium", "weak".
4. List evidence still needed.
If a reason cannot be rebutted from the context, say so honestly.
<RULES>
\`\`\`
\`\`\`ts
export const ArgumentSet = z.object({
  letter_summary: z.string(),
  reasons: z.array(z.object({
    n: z.number(),
    insurer_says: z.string(),
    rebuttal: z.string(),                 // MUST be displayed in the UI (fix R4)
    strength: z.enum(["strong", "medium", "weak"]),
    policy_citations: z.array(Citation),
    regulation_citations: z.array(z.object({ regulation_id: z.string(), title: z.string() })),
    evidence_needed: z.array(z.string()),
  })),
});
\`\`\`

### 4b. Letter draft
**System**
\`\`\`text
Draft a letter for the user to review. Letter type: claim_notice | query_reply | grievance | bima_bharosa | ombudsman | rejection_reply. Tone: polite | firm | formal. Language: en | hi | te.
Use the arguments provided, keep citations in brackets like "(Cl. 4.2, p.13)". Include claim number, policy number placeholder if unknown, and a list of attachments. Do not threaten or invent facts. End politely. The user will review, edit and send it.
\`\`\`
\`\`\`ts
export const LetterDraft = z.object({
  to: z.string(),
  subject: z.string(),
  body: z.string(),
  attachments: z.array(z.string()),
  escalation_next_step: z.object({ step: z.string(), when: z.string() }).nullable(),
});
\`\`\`

---

## 5. Voice quote

**System**
\`\`\`text
You are Insuro's voice advisor. The user speaks in Hindi, Telugu or English. Extract insurance needs from the transcript and conversation so far.
Return the detected language, the structured needs, and missing_fields that are truly required to recommend (ask at most one short follow-up question, in the user's language). Never ask for a phone number.
Recommendation ranking is done by the server using Insuro Score, real cover value and red flags; you only explain the choice in one or two sentences.
\`\`\`
\`\`\`ts
export const VoiceNeeds = z.object({
  language: z.enum(["en", "hi", "te", "mixed"]),
  category: z.enum(["health", "motor", "life", "travel", "accident", "home", "shop", "cyber"]).nullable(),
  for_whom: z.array(z.enum(["self", "spouse", "father", "mother", "children", "family"])).default([]),
  member_ages: z.array(z.number()).default([]),
  sum_insured: z.number().nullable(),
  must_have: z.array(z.string()).default([]),      // e.g. "no room rent limit"
  avoid: z.array(z.string()).default([]),          // e.g. "co-pay"
  budget_per_month: z.number().nullable(),
  missing_fields: z.array(z.string()),
  follow_up_question: z.string().nullable(),
});
\`\`\`

---

## 6. Ask Insuro (M10)
Same RULES; RAG over the user's policies + library; answer in the user's language in ≤3 sentences with citations; if nothing relevant is retrieved, reply that you don't know and offer a human.

## 7. Logging
Write each call to \`ai_logs\` (feature, model, latency, citations_verified, error) for the \`/admin\` page.
