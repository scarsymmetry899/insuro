# 03 · Build Plan (phased, for the coding agent)

Deadline pressure: **Stage 1 closes 16 Dec 2026, 11:59 PM IST**; in-person judging **19–20 Dec 2026**. Priorities: get a **demo-able AI core** (library → X-ray → real cover value → claim helper → advocate) working end to end early, then add the surrounding flows. Tick boxes as you go and keep this file updated.

Legend: **[P0]** must work for the demo · **[P1]** strongly wanted · **[P2]** nice to have if time allows.

Global acceptance for every phase: \`npm run build\` and \`npm run lint\` pass; type-safe; mobile layout at 390px matches the mockup; simulated features labelled; no secrets committed.

---

## Phase 0 · Scaffold and design system  [P0]
- [ ] \`npx create-next-app@latest\` (App Router, TypeScript, Tailwind, ESLint, \`src/\` dir optional). Add Framer Motion, \`zod\`, \`ai\` (Vercel AI SDK) + provider package, \`@supabase/supabase-js\`.
- [ ] Fonts via \`next/font/google\`: Manrope, Noto Sans Devanagari, Noto Sans Telugu.
- [ ] Tailwind tokens + globals from [02_DESIGN_SYSTEM.md](02_DESIGN_SYSTEM.md) (colours, glass cards, chips, buttons, rings).
- [ ] Base components: \`PhoneShell\` (desktop phone frame), \`ScreenHeader\`, \`GlassCard\`, \`HeroCard\`, \`Chip\` (ben/red/fine/amb/soft), \`Button\` (pri/aqua/sec), \`ScoreRing\`, \`Segmented\`, \`TabBar\` with centre voice button, \`SimulatedBadge\`, \`SampleBadge\`, \`Logo\`.
- [ ] Routes stubbed for all 16 screens (see route map in 02 §7) with static sample data, so the UI can be compared to the mockups early.
- [ ] PWA manifest + icons; copy \`design/assets/3d/*.png\` to \`public/3d/\`.
- [ ] \`.env.example\` → \`.env.local\` (never commit values). Add a \`DEMO_MODE\` flag.
- [ ] Push to GitHub and connect Vercel early so every phase is deployed.
- **Acceptance:** all 16 routes render the static design close to the mockups; deployed preview URL works on a phone.

## Phase 1 · Data layer + policy ingestion  [P0]
- [ ] Supabase project; run [\`supabase/schema.sql\`](../supabase/schema.sql) (from [04_DATA_MODEL.md](04_DATA_MODEL.md)); enable \`vector\`.
- [ ] Storage buckets: \`policy-docs\` (public wordings), \`user-docs\` (private).
- [ ] Ingestion pipeline ([08_POLICY_INGESTION.md](08_POLICY_INGESTION.md)): PDF/URL → text per page (keep page numbers) → clause split (by numbered headings) → embeddings → AI classification (benefit / red flag / fine print, severity, EN/HI/TE explanation) → Insuro Score → store with source URL, fetched date, UIN.
- [ ] Scanned PDFs: fall back to vision/OCR.
- [ ] Seed **at least 20** real public wordings (target 40–60 by Phase 6), including a ₹5L family floater health policy used as "Family Floater Care" stand-in in the demo (display name may be the real product name + "sample" only if fictional; prefer the real product name with its source link).
- [ ] Library UI (03): categories, search, cards with counts + score ring, source + fetched date, honesty note. **Family Floater Care shows ₹5L.**
- [ ] "Add PDF / URL" runs the pipeline live with progress states.
- **Acceptance:** a real public wording can be ingested from a URL and appears in the library with clauses classified; every library record shows its source.

## Phase 2 · Policy X-ray, Real Cover Value, Compare (hero)  [P0]
- [ ] X-ray summary (04): score ring, verdict, counts, tabs, top red flags with severity, clause no. and page.
- [ ] Clause detail (05): exact quote, clause/page, plain words with EN/HI/TE toggle, why-it-matters example, next flags. Fix spacing (R3).
- [ ] Quote verification: each AI point's quote must be found (normalised substring) in the stored clause text; otherwise drop it.
- [ ] Real Cover Value (06): scenario engine that applies room-rent cap + proportionate deduction, sub-limits, co-pay, consumables step by step; "Sample estimate" labels; user-entered bill amount.
- [ ] Insuro Score with in-app "How this score works".
- [ ] Compare (07) for 2–3 policies. Fix spacing (R3).
- [ ] User upload flow (PDF/photo) with DPDP consent sheet → X-ray.
- **Acceptance:** uploading a health policy PDF produces benefits, ranked red flags and fine print with verifiable citations, and a real-cover-value breakdown; compare works on real library data.

## Phase 3 · Claim Helper, document checker, tracker  [P0]
- [ ] Claim Helper (10): text + voice input (browser STT first; Sarvam when key present) → pick matching saved policy → structured answer: covered (yes/no/partly), payout estimate, included / not included, watch-outs, best way to proceed, checklist, citations. "Talk to a human" when confidence is low.
- [ ] Document checker (11): upload images/PDF → vision checks (blur, missing page, date/name mismatch, excluded items) with pass/fix states.
- [ ] Claim tracker (11): 5 steps with owner, due date, status; "Action needed" card.
- **Acceptance:** "Papa ko cataract surgery" returns a cited, policy-grounded answer and creates a claim with checklist; a blurry page is flagged.

## Phase 4 · Claim Advocate  [P0]
- [ ] Seed \`regulations\` with a few public IRDAI documents relevant to claim settlement / grievance redressal / Ombudsman (store title, source URL, short excerpt). TODO: confirm exact documents and clause references.
- [ ] Argument builder (12): rejection letter upload/photo → extract reasons → rebut each with policy clauses + regulation citations → strength rating → evidence needed. **Rebuttal text visible** (R4). Tone and language selectors.
- [ ] Letter draft (13): editable letter, attachments, escalation timeline with reminders, "Open in mail app" (\`mailto:\`) and copy. Never sends. "Not legal advice".
- **Acceptance:** a sample rejection letter yields ≥2 cited rebuttals and an editable appeal letter in the chosen tone/language.

> ✅ **Demo-able core reached after Phase 4.** Record a rough walkthrough at this point as a fallback.

## Phase 5 · Buy, voice, home  [P1]
- [ ] Voice quote (08): language chips, listening state, need extraction (structured), follow-up only for missing info, recommendation by real value + red flags, base + GST = final, 30-minute lock countdown, "No calls".
- [ ] TTS playback (Sarvam or browser \`speechSynthesis\`) behind \`VoiceProvider\` interface.
- [ ] Home dashboard (02): protection score, gaps, renewal alert, live claim card, policies; tab bar.
- [ ] My Policies vault: list, add from library/upload, nominee & family.
- [ ] Ask Insuro voice sheet on every screen (M10), answers only with citations.
- **Acceptance:** a Hindi voice (or typed) request produces a recommended policy with a locked price; dashboard reflects Rohan's data.

## Phase 6 · Surrounding flows  [P1]
- [ ] Super-app concept home (01) as demo entry.
- [ ] UPI success trip cover (09) with ₹19 offer, simulated payment label, simulated parametric delay payout.
- [ ] Checkout ₹49 trip toggle.
- [ ] Family health Tier 2 (16): family builder, SI options, sample hospitals, Telugu explainer voice.
- [ ] Renewals / UPI AutoPay (14): simulated mandate, red-flag re-check vs new wording, Pause/Cancel/Switch, debit history.
- [ ] Shop Shield (15): cover toggles, live premium, simulated settlement, Telugu/Hindi Soundbox announcement audio. Fix spacing (R3).
- [ ] Expand library to 40–60 real public wordings.
- **Acceptance:** each flow is clickable end to end with simulated labels.

## Phase 7 · Demo mode, polish, deploy  [P0]
- [ ] Seed Rohan persona + demo claim CLM-2048 + rejection letter + mandate.
- [ ] "Reset demo" and \`/admin\` (advance claim, trigger delay payout, AI logs) protected by a simple admin secret.
- [ ] Mobile QA on a real phone viewport; check the four mockup fixes (R2, R3 ×3 screens, R4).
- [ ] Empty/error/loading states; graceful AI failure ("I don't know" + retry).
- [ ] README: architecture, setup, env vars, screenshots, simulated-features list, honesty note.
- [ ] Production deploy on Vercel; smoke test every demo step from [06_DEMO_SCRIPT.md](06_DEMO_SCRIPT.md).
- [ ] Hand back to Abhi: demo URL, repo status, list of anything incomplete. **Do not submit anything to the hackathon.**

## Phase 8 · If time remains  [P2]
- [ ] Telugu UI strings for key flows; more languages.
- [ ] Claim alerts (in-app notifications).
- [ ] Insurer claim settlement ratio filter with cited public source.
