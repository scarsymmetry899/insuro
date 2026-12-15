# AGENTS.md: instructions for the coding agent (Insuro)

You are the engineering agent building **Insuro**, a hackathon prototype. Build the full working app described here. Work autonomously, phase by phase, and keep the owner (Abhi) informed through commits and a short status note at the end of each phase.

## Read these docs in this order
1. \`README.md\`: overview, deadlines, repo map
2. \`docs/01_PRODUCT_SPEC.md\`: **the product spec** (modules M1–M10, trust rules, demo). Its §0 "Resolutions" overrides anything else.
3. \`docs/02_DESIGN_SYSTEM.md\`: tokens, components, screen → route map
4. \`docs/03_BUILD_PLAN.md\`: phased checkbox plan; follow it in order and tick tasks as you complete them
5. \`docs/04_DATA_MODEL.md\` + \`supabase/schema.sql\`
6. \`docs/05_AI_PROMPTS.md\`
7. \`docs/08_POLICY_INGESTION.md\`
8. \`docs/06_DEMO_SCRIPT.md\`, \`docs/07_HACKATHON_BRIEF.md\`
9. \`design/screens/*.png\` and \`design/source/bare_*.html\` (exact markup/CSS for each screen)

\`docs/history/\` is reference only; do not build from v1.

## Product in one paragraph
Insuro is an AI insurance expert for Bharat. It ingests public Indian policy wordings, splits them into clauses and uses an LLM to sort every clause into **green benefits**, **ranked red flags** and **fine print**, each citing clause number, page and exact quote, with plain-language explanations in English, Hindi and Telugu. It shows the **Real Cover Value** (what a policy actually pays for common scenarios), an **Insuro Score**, and side-by-side comparison. **Claim Helper** answers "what happened to me" from the user's saved policy: covered or not, payout estimate, what's included, watch-outs, best way to proceed, document checklist, plus a document checker and claim tracker. **Claim Advocate** reads a rejection letter, rebuts each reason with clauses and IRDAI rules, and drafts letters the user reviews and sends. Around this: voice quote with locked price, moment-of-need trip cover, family health for Tier 2, policy vault with protection score, UPI AutoPay renewal re-check, Shop Shield for merchants, and a super-app integration concept.

## Non-negotiables
1. **AI is the core.** Policy reading, clause sorting, claim matching, document checks and rebuttals must be done by real AI calls on real documents, not hard-coded answers. If the AI were removed, the product must stop working. Judges reject mock screens.
2. **Citations always.** Every cover statement cites clause number and page; verify quotes are in the source text. If unsure, say "I don't know" and offer a human. Never invent cover, payouts or legal claims.
3. **Simulated and labelled.** UPI payments, UPI AutoPay, Soundbox settlement, insurer/TPA APIs and email sending are simulated and visibly labelled "Simulated". No real payments, no card entry.
4. **Insuro never sends** emails or complaints. It drafts; the user reviews, edits and sends (copy / open in mail app).
5. **DPDP consent.** Ask for clear per-purpose consent before processing uploaded documents; provide "Delete my data"; keep user documents in a private bucket with signed URLs.
6. **No Paytm logo** or Paytm brand assets. The super-app screen is a "Sample super-app" labelled "Super-app integration (concept)".
7. **Fictional demo data** only for people, claims and merchants; label "sample". Library policies should be real public wordings with source links.
8. **Honesty about the library.** Never claim it covers "all" policies; show "Library is growing; always verify with the insurer's latest wording."
9. **No invented statistics** or market numbers anywhere in the app, README or pitch. Mark unknowns as TODO.
10. **No phone number at quote stage**, "No calls".
11. **Secrets** only in \`.env.local\` / Vercel env vars. Never commit or print them.
12. **Do not submit** anything to the hackathon, send emails, or make the repo public. That is Abhi's decision.

## Mockup fixes to apply in the build
- Policy Library (03): Family Floater Care shows **₹10L**; use **₹5L** to match the other screens.
- Screens 05, 07, 15: fix small spacing gaps; consistent rhythm; content never hidden behind the bottom CTA.
- Screen 12: the "Insuro replies" rebuttal text is hidden behind the chevron; **show the rebuttal text**.

## Stack
- Next.js App Router + TypeScript + Tailwind CSS + Framer Motion, PWA, deployed on Vercel.
- Supabase: Postgres, Storage, pgvector (\`supabase/schema.sql\`).
- Vercel AI SDK (\`ai\`) with structured outputs (\`generateObject\` + Zod). Default LLM provider: Google Gemini (\`GOOGLE_GENERATIVE_AI_API_KEY\`); keep provider choice in one config file so it can be swapped.
- Vision/OCR through the multimodal LLM for scanned PDFs, bills and letters; text-layer PDFs parsed directly.
- Voice behind a \`VoiceProvider\` interface: Sarvam AI STT/TTS (default, not yet confirmed by Abhi) and browser Web Speech API fallback (\`SpeechRecognition\`/\`speechSynthesis\`).
- Fonts: Manrope, Noto Sans Devanagari, Noto Sans Telugu via \`next/font/google\`.

## Suggested structure
\`\`\`
src/app/                 routes (see docs/02_DESIGN_SYSTEM.md §7) + api routes
src/components/ui/       design-system components
src/components/<module>/ module components
src/lib/ai/              provider config, prompts, schemas, citation verification
src/lib/ingest/          PDF text, clause splitting, embeddings, classification
src/lib/cover-value/     deterministic payout maths
src/lib/voice/           VoiceProvider (Sarvam, browser)
src/lib/supabase/        clients (browser anon, server service role)
src/lib/demo/            Rohan seed data
scripts/ingest.ts        batch ingestion
supabase/schema.sql
public/3d/               3D assets copied from design/assets/3d
\`\`\`

## Coding conventions
- TypeScript strict; no \`any\` without reason. Validate all AI outputs and API inputs with Zod.
- Server-side only for LLM, service-role and Sarvam keys (route handlers / server actions).
- Small, reusable components; design tokens in Tailwind config, not scattered hex values.
- Mobile-first at 390px; desktop shows the phone frame. Accessible: labels on buttons, sufficient contrast, visible focus, \`prefers-reduced-motion\`.
- Currency formatted Indian style (₹2,61,500) with tabular numerals.
- Keep the app working without optional keys: if Supabase or the LLM key is missing, show a clear setup message; if Sarvam is missing, use browser speech.
- Commit after each completed task group with clear messages; push to \`main\` (or a feature branch if asked).

## Definition of done (per phase and overall)
- [ ] \`npm run build\` and \`npm run lint\` pass with no type errors.
- [ ] The phase's acceptance criteria in \`docs/03_BUILD_PLAN.md\` are met, and boxes are ticked.
- [ ] Screens match the mockups in \`design/screens/\` (layout, colours, type, components), with the four mockup fixes applied.
- [ ] AI features work on real inputs: upload an unseen policy PDF → X-ray with verified citations; ask a claim question → cited answer; upload a rejection letter → cited rebuttals and letter draft.
- [ ] Simulated features are labelled; consent and delete-my-data exist; disclaimers shown.
- [ ] Demo flow in \`docs/06_DEMO_SCRIPT.md\` runs end to end on the deployed Vercel URL, with Reset demo and \`/admin\`.
- [ ] README updated with architecture, setup, env vars, screenshots and known limitations.
- [ ] Final status note lists what works, what doesn't, and any TODOs. Nothing submitted anywhere.
