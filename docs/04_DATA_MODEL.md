# 04 · Data Model (Supabase)

The runnable SQL is in [\`supabase/schema.sql\`](../supabase/schema.sql). Summary:

| Table | Purpose | Key fields |
|---|---|---|
| \`insurers\` | IRDAI-registered insurers | name, segment, irdai_registration_no, website |
| \`policies\` | one row per policy wording / variant in the library | category, sub_category, uin, sum_insured_options, default_sum_insured, source_url, fetched_at, version, page_count, clause_count, insuro_score, score_breakdown, status |
| \`policy_clauses\` | clauses with embeddings and AI labels | clause_no, page, text, embedding vector(768), type (benefit/red_flag/fine_print/other), severity, title, quote, explain_en/hi/te, why_it_matters, params (structured values for payout maths) |
| \`scenarios\` | claim scenarios for Real Cover Value | key, label, sample_bill |
| \`cover_value_results\` | cached scenario payouts | bill_amount, effective_payout, breakdown |
| \`profiles\` | app users (demo user = Rohan) | display_name, city, preferred_language, protection_score |
| \`consents\` | DPDP per-purpose consent log | purpose, granted, granted_at |
| \`family_members\` | family / nominees | relation, age, is_nominee |
| \`user_policies\` | the user's vault | policy_id, sum_insured, premium, renewal_date, upload_path |
| \`quotes\` | voice quotes | needs, recommended_policy_id, base/gst/final, locked_until |
| \`claims\` | claim helper cases | claim_no, description, ai_assessment, estimated_payout, status |
| \`claim_steps\` | tracker timeline | step_no, owner_initials, owner_role, due_date, status |
| \`claim_documents\` | checklist + AI checks | kind, check_status, check_issues |
| \`regulations\` | IRDAI rules used in arguments | title, reference, excerpt, source_url |
| \`advocate_letters\` | drafts and argument builder output | letter_type, tone, language, extracted_reasons, arguments, body, status |
| \`mandates\` | simulated UPI AutoPay | amount, next_debit, status, recheck, debit_history |
| \`merchants\` | Shop Shield | covers, monthly_premium |
| \`conversations\` | Ask Insuro / voice transcripts with citations | module, language, transcript, citations |
| \`ai_logs\` | admin view of AI calls | feature, model, output, citations_verified, latency_ms |

## Notes
- **Embedding dimension:** default \`vector(768)\`. Change it to match the embedding model actually used (e.g. some models output 1536 or 3072 dims; pgvector HNSW supports up to 2000 dims for \`vector\`, so for larger outputs use a reduced-dimension option if the model offers one, or an exact index).
- \`params\` on clauses is what makes Real Cover Value deterministic: the AI extracts structured values (room-rent % or amount, co-pay %, sub-limit amounts, consumables excluded) and code does the arithmetic, so the maths shown on screen is reproducible.
- **Insuro Score sketch (explain in-app):** start at 100; subtract weighted red flags (High 8, Medium 4, Low 2, capped); add coverage breadth from benefit groups; adjust for value (payout ratio across scenarios). Tune weights on the seed set and document the final formula in the README. The weights are a product choice, not a statistic.
- **Storage:** \`policy-docs\` bucket for public wordings; \`user-docs\` private bucket, served through short-lived signed URLs.
- **Demo user:** seed one profile "Rohan" (Warangal) and use it when \`DEMO_MODE=true\`; Supabase Auth can be added later.
- **Delete my data:** a server route that deletes the user's uploads from \`user-docs\` and cascades user rows.
