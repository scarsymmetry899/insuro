# 01 · Insuro Product Spec (final, v2 + approved lighter design)

> This is the authoritative product spec. It is build prompt **v2** (kept unchanged in
> [\`docs/history/INSURO_BUILD_PROMPT_v2_original.md\`](history/INSURO_BUILD_PROMPT_v2_original.md)),
> cleaned up and aligned with the approved lighter mockups in [\`design/screens/\`](../design/screens/).
> Where this spec and the mockups disagree, the "Resolutions" list in §0 wins.
> v1 (history only): [\`docs/history/INSURO_BUILD_PROMPT_v1.md\`](history/INSURO_BUILD_PROMPT_v1.md).

**One line:** Insuro is an AI insurance expert for Bharat. It reads the fine print of Indian policies, tells you in your own language what you're really covered for, helps you buy the right cover at the moment you need it, and fights your claim alongside you.

**Tagline:** Insurance, by default.

**Event:** Paytm Build for India AI Hackathon – Bengaluru. Theme: **Insurance: from afterthought to default**, plus the cross-cutting plays **"Conversations, not screens"** and **"Trust as a product feature"**. Stage 1 closes **16 Dec 2026, 11:59 PM IST**. The in-person event is **19–20 Dec 2026** at Paytm, Bellandur. Judges need a *functional* prototype where AI does the core job; mock screens or slide walkthroughs do not count. See [07_HACKATHON_BRIEF.md](07_HACKATHON_BRIEF.md).

**AI is the core:** take the AI out and nothing is left. It reads and splits policies, sorts clauses into benefits / red flags / fine print, computes real cover value, matches a claim story to clauses, checks documents, and builds the argument for an appeal.

---

## 0. Resolutions (spec ↔ mockup alignment)

| # | Topic | Decision for the build |
|---|---|---|
| R1 | Design reference | The **lighter** mockup set in \`design/screens/\` (final revision of the approved dark-navy system) is the design to match. The v2 prompt's "approved v2 dark navy" refers to the same design system; the lighter set is its final form. |
| R2 | Family Floater Care sum insured | Screen 03 (Policy Library) shows **₹10L** on the Family Floater Care card; screens 04–07 and the demo script use **₹5L**. **Use ₹5L** everywhere, including the library card. |
| R3 | Spacing on 05, 07, 15 | Screens 05 (clause detail), 07 (compare) and 15 (Shop Shield) have small spacing gaps. Keep a consistent vertical rhythm (see [02_DESIGN_SYSTEM.md](02_DESIGN_SYSTEM.md) §Spacing) and make sure the bottom CTA never collides with content. |
| R4 | Rebuttal text on 12 | On screen 12 (Claim Advocate) the "Insuro replies" rebuttal text is hidden behind the expand chevron. **Show the rebuttal text** (2–3 lines, expandable), not just citation chips. |
| R5 | Sample counts | "54 sample policies", "14 benefits / 5 red flags / 6 fine print", scores (79, 86, 88, 58, 64, 68), payouts (₹2,61,500 etc.) are **fictional demo values** shown in the mockups. Real values must come from the AI analysis of the actual ingested wording; seed data may reproduce the mockup values only if the underlying seeded wording supports them, otherwise show the computed values. |
| R6 | Paytm numbers | The v2 prompt mentions "500M+ users". Treat any Paytm figure as **TODO: cite a public source** before it appears in the pitch or README. Don't hard-code it in the app. |
| R7 | Voice provider | Sarvam AI for Hindi/Telugu/English STT/TTS is the **default but not yet confirmed by Abhi**; build behind a provider interface with a browser Web Speech fallback. |
| R8 | Repo owner | Whether the repo lives under \`scarsymmetry899\` is not yet confirmed by Abhi. The repo is currently private; it will be made public for submission only after Abhi approves. |

---

## 1. Design (approved direction)
Match the lighter mockups in \`design/screens/\` (HTML/CSS source in \`design/source/\`). Tokens and components: [02_DESIGN_SYSTEM.md](02_DESIGN_SYSTEM.md).
- Colours: midnight navy and indigo, with an electric-indigo accent and an aqua accent. Benefits use a **green** pill, red flags a **red/coral** pill, fine print a **grey** pill (amber variant for caution).
- Fonts: Manrope for Latin text, Noto Sans Devanagari and Noto Sans Telugu for Indic text.
- Style: glass cards, gradient glows, 3D assets from \`design/assets/3d/\`, progress rings.
- Brand: "insuro." with the shield-and-check mark (inline SVG in \`design/source/build.py\`, function \`mark()\`).
- Mobile-first PWA in a 390px-wide layout. On desktop, render it inside a phone mockup.
- Dark screens: 01, 02, 03, 06, 08. Light screens: 04, 05, 07, 09–16.
- All data is fictional sample data and the app says so ("sample"). **No Paytm logo.** Paytm-style touchpoints are labelled "super-app integration (concept)".

## 2. Tech stack
- **App:** Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion. PWA. Deployed on Vercel. Public GitHub repo at submission time.
- **Data:** Supabase: Postgres, Storage (private bucket for user documents), pgvector for clause embeddings.
- **AI:** an LLM through the Vercel AI SDK with structured JSON output (\`generateObject\` + Zod) for clause sorting and claim answers; embeddings for clause search (RAG); vision/OCR for policy PDFs, bills and letters. Provider-agnostic; Google Gemini works (Abhi has a Gemini key).
- **Voice:** Sarvam AI STT/TTS for Hindi, Telugu and English (default, swappable, see R7), with browser Web Speech API fallback.
- **Simulated and labelled "Simulated":** UPI payments, UPI AutoPay mandate, Soundbox settlement, insurer/TPA APIs, email sending. The AI drafts emails; the user copies them or opens them in their own mail app (\`mailto:\`).

---

## 3. Modules and features

### M1. Policy Library: "every Indian policy, decoded" (screen 03)
- **Categories:** health (individual, family floater, senior citizen, top-up and super top-up, critical illness), motor (car and two-wheeler: comprehensive, third-party only, own damage, add-ons), life (term, endowment, ULIP), travel (domestic and international), personal accident, home, shop and SME, cyber.
- **Ingestion pipeline:** IRDAI list of registered insurers → collectors for each insurer's public policy wording PDFs and Customer Information Sheets (CIS) → text extraction → clause splitting → embeddings → AI sorting and scoring. Each policy stores source URL, fetch date, version and IRDAI UIN where printed. Details: [08_POLICY_INGESTION.md](08_POLICY_INGESTION.md).
- **Demo scope:** a curated starter set of about 40–60 real public policy wordings across categories (the mockup label "54 sample policies" is illustrative), plus a live **"Add PDF / URL"** button that runs the pipeline in front of the judges.
- **Search and filters:** category, insurer, premium band, sum insured, claim settlement ratio (only if sourced from a public report, with the source shown), red-flag count. Sort/highlight toggle: Benefits · Flags · Fine print.
- **Card content:** policy name, sum insured chip, benefit / red-flag / fine-print counts, Insuro Score ring, optional 3D icon.
- **Honesty note in the app:** "Library is growing; always verify with the insurer's latest wording." Never claim to cover "all" policies.

### M2. Policy X-ray (screens 04, 05, 06, 07)
For any policy, from the library or uploaded:
- **Summary (04):** Insuro Score ring, one-line verdict ("Good, with 5 catches"), page and clause counts, tabs Benefits · Red flags · Fine print with counts, top red flags with severity (High/Med/Low), clause number and page, and a CTA "See real cover value".
- **Green benefits:** what's covered, grouped (hospitalisation, day care, pre- and post-hospitalisation, restoration, no-claim bonus, AYUSH, maternity, zero depreciation, roadside assistance, terminal illness, …).
- **Red flags, ranked High / Medium / Low:** room-rent caps and proportionate deductions; disease-wise sub-limits and co-pay; waiting periods (initial, specific disease, pre-existing) and permanent exclusions; zonal pricing/co-pay; consumables not covered; depreciation and NCB loss rules; suicide and other exclusions, moratorium periods; claim intimation deadlines and short document windows; "reasonable and customary charges" clauses; auto-renewal and cancellation terms.
- **Fine print:** neutral but important terms such as free-look period, grace period, portability rules.
- **Clause detail (05):** severity pill, language toggle EN · हिन्दी · తెలుగు, exact quote, clause number and page link, "In plain words" explanation in the chosen language, visual explanation (e.g. proportionate deduction), "Why it matters" sample estimate, next flags, CTA "Compare policies without this cap".
- **Every point** shows clause number, page, exact quoted text, a one-line plain-language explanation (EN/HI/TE) and a "why it matters" example. The quote must be verified as a substring of the source clause text; if it can't be verified, drop the point.
- **Real Cover Value (06):** headline sum insured vs **effective payout** for scenarios (cataract, knee replacement, dengue hospitalisation, heart surgery, bike accident, trip delay). Step-by-step maths (bill − room-cap deduction − consumables − co-pay = effective payout). Scenario costs are labelled "Sample estimate"; users can enter their own hospital estimate.
- **Insuro Score** (0–100): coverage breadth, red-flag weight, value for money, claim ease. The method is explained in-app (see 04_DATA_MODEL / 05_AI_PROMPTS for the formula sketch).
- **Compare (07):** 2–3 policies side by side on Insuro Score, scenario payouts, red flags, benefits, premium; a "best value" highlight and a one-line trade-off; CTA "Get a locked quote by voice".

### M3. Buy: the right cover at the right moment (screens 08, 09, 16)
- **Voice quote (08):** speak in Hindi, Telugu or English. AI extracts needs, asks only for what's missing, recommends by real value and red flags. Shows base + GST = final price, **locked for 30 minutes** with a countdown, and **"No calls"**. Phone number is not asked at quote stage.
- **Moment-of-need cover (09):** a ₹19 cover offer on the UPI payment-success screen ("Protect your 18 Dec trip": delay ₹500, cancellation, lost bag) and a ₹49 trip-protection toggle at flight/bus checkout. Parametric delay cover: delay > 3 hours → payout to UPI automatically, no claim form (simulated trigger). Payment screen labelled "Paid via UPI · simulated".
- **Family health for Tier 2 (16):** family builder (members + ages), sum insured options, nearby cashless hospitals (sample list for Warangal), "Explain this plan to my family" voice explainer in Telugu/Hindi, plan-at-a-glance with red flags, "See locked price".

### M4. My Policies: vault and protection score (screen 02)
- Add policies by PDF upload, photo, or from the library; each is X-rayed automatically.
- Home dashboard: protection score ring ("68 of 100", "Partly protected"), cover-gap nudges ("No accident cover", "Low health cover"), renewal alerts ("Bike cover · 6 days left"), live claim card (CLM-2048, step 3/5), policy shortcuts, voice button in the tab bar (Home · Library · voice · Claims · Profile).
- Nominee and family details; documents in one place.

### M5. Claim Helper mode: "Tell me what happened" (screens 10, 11)
- Describe the problem by voice or text, e.g. "पापा की cataract surgery अगले हफ़्ते है" or "Someone hit my parked car".
- AI picks the matching saved policy and answers: **Covered?** Yes / No / Partly with cited clauses; **estimated payout** with sub-limits and co-pay applied, and what the user may pay; **included / not included**; **watch-outs / red flags for this claim** (waiting periods, intimation deadlines, network vs non-network); **best way to proceed** (cashless or reimbursement, steps, who to notify, by when); **document checklist** tailored to the claim.
- **Document checker (11):** OCR + AI flag blurry pages, missing pages, mismatched dates/names, excluded bill items.
- **Claim tracker (11):** 5-step timeline (submitted → documents verified → bill review → approval decision → money to bank), each with owner (initials, role), expected date and status; "Action needed" card with a one-tap fix; alerts at each step.
- **Talk to a human:** handoff with full context when the AI isn't sure. Never invents cover.

### M6. Claim Advocate mode: "Insuro argues for you" (screens 12, 13)
- Drafts: claim notice to insurer/TPA; replies to queries/document requests; escalation to the insurer's grievance officer; complaint on IRDAI's Bima Bharosa portal; complaint to the Insurance Ombudsman; reply to partial deduction or rejection.
- **Argument builder (12):** takes the rejection/query letter (upload or photo), extracts each reason, rebuts point by point using the policy's own clauses and applicable IRDAI rules/guidelines stored in the knowledge base (cited by name). Shows argument strength (Strong / Medium / Weak) and evidence still needed. **The rebuttal text must be visible** (R4).
- Tone: Polite · Firm · Formal escalation. Language: English, Hindi, Telugu.
- **Letter draft (13):** editable letter, attachments, **escalation timeline** (Insurer → Grievance officer → Bima Bharosa → Ombudsman, with day offsets) and reminders. "Open in mail app".
- **The user always reviews, edits and sends.** Insuro never sends anything. Disclaimer: not legal advice.

### M7. Renewals: UPI AutoPay done right (screen 14)
- UPI AutoPay mandate card (simulated): amount, frequency, next debit, max amount, masked mandate ID.
- Reminder before renewal; **red-flag re-check** before renewing ("New wording adds 10% co-pay", with clause and page); one-tap **Pause** and **Cancel**, no retention calls, debits stop on cancel; "Switch plan"; other mandates list; debit history.

### M8. Shop Shield: cover for the merchant's business (screen 15)
- Sample merchant business view: shop profile with verified badge; cover toggles (fire & stock damage, burglary, UPI fraud protection, cash in counter) with live premium (about ₹3/day, ₹312/month, labelled sample price); paid from daily UPI/Soundbox settlements (simulated); Soundbox voice announcement in Telugu/Hindi; "Update my cover". Claims go through the same Claim Helper and Advocate.

### M9. Super-app integration concept (screen 01)
- Insuro tile on a **sample** super-app home with a cover-gap nudge (e.g. bike cover ending, renew), Insuro protection score tile; bottom nav with an Insuro tab. Labelled "Sample super-app" and "Super-app integration (concept)".
- Also: cover on payment-success screen and travel checkout (M3), UPI AutoPay renewals (M7), Soundbox settlement for merchants (M8).
- Pitch angle: a payments super-app already reaches a very large user and merchant base; Insuro turns payment moments into protection. (Any user numbers: TODO cite a public source.)

### M10. Ask Insuro: voice assistant everywhere
- A voice bar/button available on every screen, across all modules, auto-detecting Hindi, Telugu or English.
- Answers only from the user's policies and the library, always with a citation; otherwise "I don't know" + human handoff.

---

## 4. Trust and compliance
- **Distribution route:** tech platform through an IRDAI-licensed broker or corporate agent partner (pitch point).
- **Regulatory realism:** must work within IRDAI (and where relevant RBI/NPCI for UPI/AutoPay) norms; DPDP Act for data and AI use.
- **DPDP Act:** clear per-purpose consent before document upload/processing, "Delete my data", documents in a private bucket with signed URLs (encryption at rest is provided by the storage provider).
- **AI guardrails:** every answer cites its source clause or rule; when unsure, "I don't know" + human; no invented cover, payouts or legal claims; disclaimer "not financial or legal advice".
- **No spam:** no phone number at quote stage, no sales calls; contact details only for servicing a bought policy.
- The library shows source and fetch date for every document.

## 5. Data model (Supabase)
See [04_DATA_MODEL.md](04_DATA_MODEL.md) for the full SQL. Summary: insurers, policies, policy_clauses (embedding, type, severity, explanations EN/HI/TE), scenarios, cover_value_results, users/profiles, family_members, user_policies, quotes, claims, claim_steps, claim_documents, advocate_letters, mandates, merchants, conversations, regulations, ai_logs, consents.

## 6. Demo mode and judge walkthrough (3–4 minutes)
Persona **Rohan** from Warangal. Full script: [06_DEMO_SCRIPT.md](06_DEMO_SCRIPT.md).
1. Super-app home: the Insuro tile shows Rohan's cover gap.
2. He uploads his health policy (Family Floater Care, ₹5L). X-ray shows benefits, red flags and real cover value.
3. Compare with 2 library policies; switch via a Hindi voice quote at a locked price.
4. Claim Helper: "Papa ko cataract surgery" → covered/partly, payout estimate, checklist, best way to proceed; a blurry bill page is flagged.
5. Claim Advocate: upload a rejection letter → point-by-point rebuttal with clauses and an IRDAI rule cited, firm tone, escalation timeline.
6. Renewal via UPI AutoPay with red-flag re-check, then Pause.
7. Shop Shield: Soundbox announces in Telugu.
- One-click **Reset demo**, and an **/admin** page to advance a claim, trigger a delay payout and view AI logs.

## 7. Deliverables (nothing submitted without Abhi's approval)
1. Live Vercel demo + GitHub repo with README (architecture, setup, screenshots).
2. 2–3 minute demo video on a public Google Drive link.
3. One-page Stage 1 pitch in the 8-point devSemble format.
4. Abhi does the Paytm ₹10 UPI task and screenshot himself.

## 8. Out of scope for the hackathon
- Real insurer, UPI or email-sending integrations (simulated and labelled).
- Full coverage of every Indian policy on day one (the pipeline grows the library).
- Native apps.

## 9. Build order
See [03_BUILD_PLAN.md](03_BUILD_PLAN.md) for the phased, checkboxed plan. Summary from v2:
1. App shell, design system, schema, ingestion pipeline, first ~20 policies.
2. Policy X-ray, real cover value, compare (hero feature).
3. Claim Helper, document checker, tracker.
4. Claim Advocate letters and argument builder.
5. Voice quote, locked price, My Policies and home.
6. AutoPay, Shop Shield, checkout cover, super-app concept; expand library to 40–60.
7. Demo mode, mobile QA, recording, README, pitch draft for Abhi's review.
