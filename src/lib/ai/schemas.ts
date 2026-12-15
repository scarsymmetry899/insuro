import { z } from "zod";

export const COMMON_RULES = `RULES
- Use only the policy text, user documents and regulation excerpts provided in the context. Never use outside knowledge to state what a policy covers.
- Every factual point must cite clause_no and page from the context. Copy quotes exactly from the source text.
- If the context does not answer the question, say you don't know and set needs_human = true. Never guess cover, payouts or legal outcomes.
- Amounts are estimates; mark them as estimates.
- This is not financial or legal advice.
- Write plain language a first-time insurance buyer understands. Keep each explanation to one sentence.
- When asked for Hindi or Telugu, write natural spoken Hindi (Devanagari) or Telugu, keeping official terms (e.g. "co-pay", "sum insured") understandable.`;

export const CitationSchema = z.object({
  clause_no: z.string().nullable(),
  page: z.number().nullable(),
  quote: z.string().nullable(),
});

export const ClauseLabelSchema = z.object({
  clause_id: z.string(),
  type: z.enum(["benefit", "red_flag", "fine_print", "other"]),
  severity: z.enum(["high", "medium", "low"]).nullable(),
  group_name: z.string(),
  title: z.string(),
  quote: z.string(),
  params: z.record(z.string(), z.union([z.number(), z.string(), z.boolean()])).default({}),
  explain_en: z.string(),
  explain_hi: z.string(),
  explain_te: z.string(),
  why_it_matters: z.string().nullable(),
});

export const ClauseBatchSchema = z.object({
  clauses: z.array(ClauseLabelSchema),
});

export const VerdictSchema = z.object({
  verdict: z.string(),
});

export const ClaimAssessmentSchema = z.object({
  matched_policy_id: z.string().nullable(),
  insured_person: z.string().nullable(),
  language: z.enum(["en", "hi", "te", "mixed"]),
  covered: z.enum(["yes", "no", "partly", "unknown"]),
  covered_reason: z.string(),
  citations: z.array(CitationSchema),
  bill_amount: z.number().nullable(),
  payout_estimate: z.number().nullable(),
  user_may_pay: z.number().nullable(),
  deductions: z.array(
    z.object({
      label: z.string(),
      amount: z.number(),
      citation: CitationSchema.nullable(),
    })
  ),
  included: z.array(z.string()),
  not_included: z.array(z.string()),
  watchouts: z.array(
    z.object({
      text: z.string(),
      citation: CitationSchema.nullable(),
    })
  ),
  best_way: z.object({
    route: z.enum(["cashless", "reimbursement", "either"]),
    steps: z.array(z.string()),
  }),
  checklist: z.array(
    z.object({
      document: z.string(),
      required: z.boolean(),
    })
  ),
  answer_text: z.string(),
  confidence: z.number().min(0).max(1),
  needs_human: z.boolean(),
});

export const DocCheckSchema = z.object({
  pages: z.array(
    z.object({
      page: z.number(),
      document_type: z.string(),
      legibility: z.enum(["clear", "blurry", "unreadable"]),
      issues: z.array(
        z.object({
          type: z.enum([
            "blurry",
            "missing_page",
            "date_mismatch",
            "name_mismatch",
            "excluded_item",
            "other",
          ]),
          detail: z.string(),
        })
      ),
    })
  ),
  overall: z.enum(["passed", "fix_needed"]),
});

export const ArgumentSetSchema = z.object({
  letter_summary: z.string(),
  reasons: z.array(
    z.object({
      n: z.number(),
      insurer_says: z.string(),
      rebuttal: z.string(),
      strength: z.enum(["strong", "medium", "weak"]),
      policy_citations: z.array(CitationSchema),
      regulation_citations: z.array(
        z.object({
          regulation_id: z.string(),
          title: z.string(),
        })
      ),
      evidence_needed: z.array(z.string()),
    })
  ),
});

export const LetterDraftSchema = z.object({
  to: z.string(),
  subject: z.string(),
  body: z.string(),
  attachments: z.array(z.string()),
  escalation_next_step: z
    .object({
      step: z.string(),
      when: z.string(),
    })
    .nullable(),
});

export const VoiceNeedsSchema = z.object({
  language: z.enum(["en", "hi", "te", "mixed"]),
  category: z
    .enum(["health", "motor", "life", "travel", "accident", "home", "shop", "cyber"])
    .nullable(),
  for_whom: z
    .array(z.enum(["self", "spouse", "father", "mother", "children", "family"]))
    .default([]),
  member_ages: z.array(z.number()).default([]),
  sum_insured: z.number().nullable(),
  must_have: z.array(z.string()).default([]),
  avoid: z.array(z.string()).default([]),
  budget_per_month: z.number().nullable(),
  missing_fields: z.array(z.string()),
  follow_up_question: z.string().nullable(),
});

export const AskAnswerSchema = z.object({
  answer: z.string(),
  language: z.enum(["en", "hi", "te", "mixed"]),
  citations: z.array(CitationSchema),
  needs_human: z.boolean(),
});
