# Insuro: Insurance, by default.

**Insuro** is an AI insurance expert for Bharat. It reads the fine print of Indian insurance policies, tells people in their own language (English, हिन्दी, తెలుగు) what they are really covered for, helps them buy the right cover at the moment they need it, and argues their claim alongside them.

Built for the **Paytm Build for India AI Hackathon – Bengaluru** by team **Insuro**. Theme: *Insurance: from afterthought to default* (+ *Conversations, not screens*, *Trust as a product feature*).

> **Status:** functional Next.js App Router prototype built with Tailwind CSS, Framer Motion, Vercel AI SDK (`@ai-sdk/google`), Supabase-ready schema, and `VoiceProvider` (Sarvam AI + browser Web Speech fallback).

## Architecture & Setup
```
src/app/                 16 screen routes + /profile + /admin + /api/* routes
src/components/ui/       Design system (PhoneShell, GlassCard, HeroCard, ScoreRing, Chip, TabBar, AskInsuroSheet)
src/lib/ai/              Vercel AI SDK provider config, Zod schemas, quote verification, ai_logs
src/lib/ingest/          PDF extraction (unpdf + vision OCR fallback), clause splitting, classification
src/lib/cover-value/     Deterministic Real Cover Value payout maths
src/lib/voice/           VoiceProvider (Sarvam AI TTS + Web Speech fallback)
src/lib/supabase/        Browser & server service-role clients
src/lib/demo/            Rohan Warangal persona, 22-policy catalog, IRDAI regulation excerpts
```

### Local Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and set:
   - `GOOGLE_GENERATIVE_AI_API_KEY` (required for live AI Policy X-ray, Claim Helper, Claim Advocate, Voice Quote, Ask Insuro)
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (optional — app runs with in-memory/seed fallback if unset)
   - `SARVAM_API_KEY` (optional — falls back to browser Web Speech API if unset)
   - `ADMIN_SECRET` (optional — protects `/admin` and `/api/admin`)
3. Run dev server:
   ```bash
   npm run dev
   ```

### Simulated & Honesty Notes
- **Simulated (labelled in UI):** UPI payments, UPI AutoPay mandate, Soundbox settlement, insurer/TPA APIs, and email sending (`mailto:` / copy only — Insuro never sends emails).
- **Library honesty:** Library is growing; always verify with the insurer's latest wording.
- **No Paytm logo:** Super-app integration screen (`/superapp`) is labelled "Sample super-app" and "Super-app integration (concept)".

## Deadlines (IST)
| What | When |
|---|---|
| Stage 1 pitch submission closes | **16 Dec 2026, 11:59 PM IST** |
| In-person hackathon, Paytm, Bellandur, Bengaluru | **19–20 Dec 2026** |

Stage 1 needs: a one-page 8-point idea, a public Google Drive demo link, a GitHub repo link, and the ₹10 Paytm UPI task screenshot. Shortlisted teams must show a **functional prototype** where AI does the core job. Details: [docs/07_HACKATHON_BRIEF.md](docs/07_HACKATHON_BRIEF.md).

## What Insuro does
| Module | Screens |
|---|---|
| M1 Policy Library: public Indian policy wordings, decoded | 03 |
| M2 Policy X-ray: green benefits, ranked red flags, fine print, Real Cover Value, Insuro Score, compare | 04, 05, 06, 07 |
| M3 Buy: voice quote with locked price, moment-of-need trip cover, family health for Tier 2 | 08, 09, 16 |
| M4 My Policies: vault + protection score | 02 |
| M5 Claim Helper: "tell me what happened", document checker, claim tracker | 10, 11 |
| M6 Claim Advocate: rebuttal builder and letter drafts, escalation timeline | 12, 13 |
| M7 Renewals: UPI AutoPay with red-flag re-check (simulated) | 14 |
| M8 Shop Shield: merchant cover paid from settlements (simulated) | 15 |
| M9 Super-app integration concept | 01 |
| M10 Ask Insuro: voice assistant everywhere | all |

## Using this repo with Google Antigravity
1. Clone and open the repo folder in Antigravity:
   ```bash
   git clone https://github.com/scarsymmetry899/insuro.git
   cd insuro
   ```
2. Antigravity reads [`AGENTS.md`](AGENTS.md) (and [`GEMINI.md`](GEMINI.md), which points to it). Workspace rules are in [`.agent/rules/insuro.md`](.agent/rules/insuro.md).
3. Start with this instruction:
   > **Read AGENTS.md and follow it. Build Insuro phase by phase as in docs/03_BUILD_PLAN.md, matching the designs in design/screens, and tick off each task as you finish it.**
4. Work phase by phase. After each phase the agent should run the build, compare against the mockups, tick the checkboxes in `docs/03_BUILD_PLAN.md` and commit.
5. Copy `.env.example` to `.env.local` and fill in keys locally. Never commit keys.

## Design gallery
![Insuro overview board: 16 screens](design/screens/overview_board.png)

![Hero](design/screens/hero_3phones.png)

| 01 Super-app home | 02 Home dashboard | 03 Policy Library | 04 X-ray summary |
|---|---|---|---|
| ![](design/screens/01_superapp_home.png) | ![](design/screens/02_home_dashboard.png) | ![](design/screens/03_policy_library.png) | ![](design/screens/04_xray_summary.png) |

| 05 Clause detail | 06 Real Cover Value | 07 Compare | 08 Voice quote (Hindi) |
|---|---|---|---|
| ![](design/screens/05_xray_clause_detail.png) | ![](design/screens/06_real_cover_value.png) | ![](design/screens/07_compare.png) | ![](design/screens/08_voice_quote_hindi.png) |

| 09 UPI success trip cover | 10 Claim Helper | 11 Documents + tracker | 12 Claim Advocate |
|---|---|---|---|
| ![](design/screens/09_upi_success_trip_cover.png) | ![](design/screens/10_claim_helper.png) | ![](design/screens/11_document_checker_tracker.png) | ![](design/screens/12_claim_advocate.png) |

| 13 Letter draft | 14 AutoPay renewal | 15 Shop Shield | 16 Family health Tier 2 |
|---|---|---|---|
| ![](design/screens/13_advocate_letter_draft.png) | ![](design/screens/14_autopay_renewal_recheck.png) | ![](design/screens/15_shop_shield.png) | ![](design/screens/16_family_health_tier2.png) |

Mockups use fictional sample data and no Paytm logo.

## Planned stack
- Next.js (App Router) · TypeScript · Tailwind CSS · Framer Motion · PWA · Vercel
- Supabase: Postgres, Storage, pgvector
- LLM via Vercel AI SDK with structured JSON output (provider-agnostic; Gemini by default), embeddings for clause search, vision/OCR for PDFs and bills
- Voice: Sarvam AI STT/TTS for Hindi/Telugu/English (default, swappable; pending confirmation) with browser Web Speech fallback
- Simulated and labelled: UPI payments, UPI AutoPay, Soundbox settlement, insurer APIs, email sending

## Repo map
```
README.md                 this file
AGENTS.md                 primary instructions for the coding agent
GEMINI.md                 points to AGENTS.md
.agent/rules/insuro.md    Antigravity workspace rules
.env.example              required environment variables (no values)
docs/
  01_PRODUCT_SPEC.md      final product spec (v2, aligned with the mockups)
  02_DESIGN_SYSTEM.md     tokens, components, screen → route map
  03_BUILD_PLAN.md        phased checkbox plan with acceptance criteria
  04_DATA_MODEL.md        Supabase data model
  05_AI_PROMPTS.md        system prompts + JSON/Zod schemas
  06_DEMO_SCRIPT.md       3–4 min Rohan walkthrough
  07_HACKATHON_BRIEF.md   rules, deliverables, deadlines
  08_POLICY_INGESTION.md  policy library pipeline
  research/               competitor snapshot
  history/                build prompt v1 and original v2 (reference only)
design/
  screens/                16 mockup screens + overview board + hero
  source/                 HTML/CSS source of the mockups
  assets/3d/              3D illustration assets (transparent PNG)
supabase/schema.sql       database schema incl. pgvector
```

## Disclaimer
Insuro is a hackathon prototype. It does not provide financial or legal advice. All payments, mandates, settlements, insurer connections and emails are simulated. Policy information should always be verified against the insurer's latest wording.
