# Insuro: Insurance, by default.

**Insuro** is an AI insurance expert for Bharat. It reads the fine print of Indian insurance policies, tells people in their own language (**English, हिन्दी, తెలుగు**) what they are really covered for, helps them buy the right cover at the moment they need it, and argues their claim alongside them.

Built for the **Paytm Build for India AI Hackathon – Bengaluru** by team **Insuro**.
- **Theme:** *Insurance: from afterthought to default* (+ *Conversations, not screens*, *Trust as a product feature*)
- **Live Prototype:** https://insuro-coral.vercel.app/
- **Demo Video:** [Google Drive (Viewer)](https://drive.google.com/file/d/18qre2_Il3EozhKAupZsNA-sUD7BTIJ8H/view?usp=drivesdk) · Repo copy: [docs/submission/insuro_demo.webm](docs/submission/insuro_demo.webm)
- **Pitch Deck:** [PDF (0.46 MB)](docs/submission/Insuro_Pitch_Deck_Fixed.pdf) · [PPTX](docs/submission/Insuro_Pitch_Deck_Fixed.pptx) · [Stage 1 Pitch Draft](docs/STAGE1_PITCH_DRAFT.md) · [Printable HTML Deck](docs/STAGE1_PITCH_DECK.html)

---

## What Insuro Does (M1–M10)

| Module | What It Does | Route(s) |
|---|---|---|
| **Onboarding & Real Profile** | Personalized registration (Name, City, EN/HI/TE, family & owned covers) with no demo clutter; optional 1-click Rohan Sample Demo for judges | `/onboarding`, `/`, `/profile` |
| **M1 · Policy Library** | 105+ Indian insurance policies across 8 categories (Health, Motor, Life, Travel, Accident, Home, Shop, Cyber) with strict category-scoped search, inline **Coverage & Details** dropdowns, and live **Add PDF / URL** AI ingestion | `/library`, `/library/ingest` |
| **M2 · Policy X-ray & Real Cover Value** | AI classifies every clause into **green benefits**, **ranked red flags** (High/Med/Low), and **fine print** with verified verbatim quotes and EN/HI/TE explanations; deterministic payout maths for real scenarios; 2–3 policy side-by-side comparison | `/policy/[id]`, `/policy/[id]/clause/[clauseId]`, `/policy/[id]/value`, `/compare` |
| **M3 · Voice Buy & Moment-of-Need** | Speak/type in Hindi, Telugu, or English for a **30-minute locked quote** with **No calls**; ₹49 checkout toggle; ₹19 UPI-success trip cover with simulated parametric delay payout; Tier-2 family health with Warangal cashless hospitals | `/quote`, `/pay/checkout`, `/pay/success`, `/family` |
| **M4 · Policy Vault & Protection Score** | Computed protection score ring, cover-gap nudges, uploaded policies, nominee & family details, DPDP consent & Delete-my-data controls | `/`, `/profile` |
| **M5 · Claim Helper & Document Checker** | Voice/text incident intake ("what happened to me") matched to saved policy clauses with payout estimate, watch-outs, checklist, multimodal vision bill check, and 5-step claim tracker | `/claims/new`, `/claims/[id]/documents` |
| **M6 · Claim Advocate** | Reads rejection/query letters, builds **point-by-point rebuttals** citing policy clauses and IRDAI rules (visibly displayed), drafts editable appeal letters (`mailto:` / Copy — Insuro never sends emails), and shows escalation timeline | `/claims/[id]/advocate`, `/claims/[id]/advocate/letter` |
| **M7 · AutoPay Renewals** | Simulated UPI AutoPay mandate with **red-flag re-check** against updated renewal wording, 1-tap Pause / Cancel (no retention calls), and debit history | `/renewals` |
| **M8 · Shop Shield** | Merchant micro-cover toggles (fire & stock, burglary, UPI fraud, cash in counter) funded from daily UPI/Soundbox settlements (simulated) with Telugu Soundbox audio confirmation | `/merchant/shop-shield` |
| **M9 · Super-app Integration (Concept)** | Labelled *"Sample super-app"* / *"Super-app integration (concept)"* entry point showing cover-gap nudges with **no Paytm logo** | `/superapp` |
| **M10 · Ask Insuro & Admin** | Floating voice assistant on every screen answering only from saved/library clauses with citations; `/admin` demo reset, claim step advance, and live `ai_logs` | TabBar Mic, `/admin` |

---

## Tech Stack & Architecture

- **Framework:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · PWA (`src/app/manifest.ts`) · Vercel
- **AI & OCR:** Vercel AI SDK (`ai`, `@ai-sdk/google`, Gemini `gemini-2.5-flash` + `text-embedding-004`) with Zod structured outputs (`generateObject`), `unpdf` text extraction + multimodal PDF/image vision OCR fallback, and verbatim quote verification (`src/lib/ai/verify.ts`)
- **Voice (`VoiceProvider`):** Sarvam AI TTS (`bulbul:v3`, speaker `priya`) & STT (`saarika:v2.5`) for English, Hindi, and Telugu, with automatic browser Web Speech API fallback
- **Database & Storage:** Supabase Postgres + `pgvector` (`supabase/schema.sql`, `match_clauses` RPC) + `policy-docs` (public) and `user-docs` (private) buckets
- **UI/UX:** Mobile-first 390px layout in a centered desktop phone frame (`PhoneShell`), global **Light / Dark mode** toggle (`ThemeContext`), `Manrope` + `Noto Sans Devanagari` + `Noto Sans Telugu`, Indian currency formatting (`₹2,61,500`)

```text
src/
  app/
    page.tsx                 Home dashboard (user-scoped or demo mode) + PDF upload CTA + 4-step guide
    onboarding/              User registration & Judge Demo Mode launcher
    superapp/                01 · Sample super-app concept
    library/                 03 · 105-policy library with category segregation & coverage dropdowns
    library/ingest/          Live PDF / URL AI X-ray ingestion
    policy/[id]/             04–06 · X-ray summary, clause detail (EN/HI/TE), Real Cover Value
    compare/                 07 · Side-by-side real-value comparison
    quote/                   08 · Voice quote with 30:00 locked price & No calls
    pay/checkout/ & success/ 09 · ₹49 checkout toggle & ₹19 UPI success parametric trip cover
    claims/new/ & [id]/      10–13 · Claim Helper, Document Checker, Tracker, Advocate & Letter Draft
    renewals/                14 · UPI AutoPay with red-flag re-check
    merchant/shop-shield/    15 · Merchant Shop Shield with Telugu Soundbox audio
    family/                  16 · Tier-2 Family Health & cashless hospitals
    profile/                 DPDP consent switches, family vault, Delete my data
    admin/                   Demo reset, claim/payout controls, live AI logs
    api/                     ingest, policies, claims/assess, claims/check-document, advocate/rebut,
                             advocate/draft, quote, ask, voice/tts, voice/stt, admin
  components/ui/             PhoneShell, ThemeContext, TabBar, AskInsuroSheet, GlassCard, HeroCard,
                             ScoreRing, Chip, Segmented, Button, Badges, Logo
  lib/
    ai/                      Provider config, Zod schemas, quote verification, ai_logs
    ingest/                  PDF extraction, clause splitting, classification pipeline
    cover-value/             Deterministic scenario payout engine
    voice/                   Sarvam AI + Web Speech VoiceProvider
    supabase/                Browser & service-role clients
    user/                    User onboarding session & protection score calculator
    demo/                    105-policy catalog, coverage details, Rohan demo data, IRDAI excerpts
scripts/
  ingest.ts                  CLI batch PDF ingestion
  seed_supabase.ts           Idempotent Supabase seeder (insurers, policies, clauses, scenarios, regulations)
supabase/
  schema.sql                 Full Postgres + pgvector + RLS schema
```

---

## Local Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and fill in:
   - `GOOGLE_GENERATIVE_AI_API_KEY` — required for live AI X-ray, Claim Helper, Claim Advocate, Voice Quote, and Ask Insuro
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` — optional (falls back to in-memory/seed catalog if unset)
   - `SARVAM_API_KEY` — optional (falls back to browser Web Speech if unset)
   - `ADMIN_SECRET` — optional (protects `/admin` and `/api/admin`)
3. **Initialize Supabase (optional):**
   Run [supabase/schema.sql](supabase/schema.sql) in your Supabase SQL Editor, create `policy-docs` (public) and `user-docs` (private) storage buckets, and seed the database:
   ```bash
   npx tsx scripts/seed_supabase.ts
   ```
4. **Run locally:**
   ```bash
   npm run dev
   ```
5. **Lint, typecheck & build:**
   ```bash
   npm run lint
   npx tsc --noEmit
   npm run build
   ```

---

## Design Gallery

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

---

## Roadmap: Phase 2, Phase 3 & Production Optimization

### Phase 2 — 30–60 Day Tier-2 Pilot & Real Rails
- **Licensed Broker / Insurer Sandbox:** Connect to an IRDAI-licensed Corporate Agent / Web Aggregator / Broker API for real KYC, live underwriting, 30-minute locked quotes, and policy issuance.
- **Full-Corpus Clause Ingestion:** Batch-ingest official policy wording PDFs for all 105+ catalog policies into Supabase `pgvector` (`match_clauses`) so every policy has verified verbatim quotes and deterministic Real Cover Value maths, plus automated wording-diff alerts on renewal.
- **Real UPI AutoPay & Soundbox Hooks:** Replace simulated mandates and merchant settlements with NPCI UPI AutoPay mandate APIs and real-time Soundbox settlement deduction webhooks for Shop Shield.
- **Verified IRDAI & Ombudsman Citations:** Replace remaining `TODO` references in `src/lib/demo/regulations.ts` with verified IRDAI Master Circular PDFs and add one-click Bima Bharosa / Insurance Ombudsman complaint packet exports.
- **Persistent Authenticated Family Vaults:** Upgrade onboarding/profile sessions to Supabase Auth with strict Postgres Row-Level Security (RLS) across family members and devices.

### Phase 3 — Scale Across Bharat & Embedded Ecosystem
- **10+ Indian Languages:** Expand Sarvam AI STT/TTS and plain-language clause explanations beyond English, Hindi, and Telugu to Tamil, Kannada, Marathi, Bengali, Gujarati, Malayalam, Odia, and Punjabi with localized medical glossaries.
- **Super-App Mini-App SDK:** Package Quote, Trip Cover, AutoPay Re-Check, and Shop Shield as embeddable super-app widgets triggered at UPI checkout, travel booking, and merchant settlement moments.
- **Cashless TPA Pre-Auth & Discharge Copilot:** Line-by-line hospital bill OCR during admission and discharge to flag disproportionate room-rent deductions and non-payable consumables before the patient pays out of pocket.
- **Insurer Claim-Settlement Intelligence:** Surface historical claim settlement ratios, grievance trends, and cohort-level red-flag alerts inside Compare and Voice Buy.

### Production Optimization (Latency, Cost, Accuracy & Security)
- **AI Caching & Tiered Routing:** Deduplicate policy X-rays and EN/HI/TE translations by PDF SHA-256 hash in Supabase; run `unpdf` text extraction first and invoke multimodal vision OCR only on scanned/image pages; stream Claim Helper and Claim Advocate responses for sub-second perceived latency.
- **Strict Citation Verification:** Run deterministic verbatim/fuzzy quote checks (`src/lib/ai/verify.ts`) on every AI-generated claim answer and rebuttal, automatically retrying or falling back to *"I don't know"* when a quote cannot be grounded in source clauses.
- **Tier-2/3 Network & PWA Performance:** Edge-cache `/api/policies`, lazy-load heavy 3D/Framer Motion assets, compress media for low-bandwidth 3G/4G connections, and cache saved policies and emergency claim checklists offline in the PWA service worker.
- **DPDP & Security Hardening:** Enforce per-purpose consent checks server-side on every upload/AI route, serve `user-docs` only via short-lived signed URLs, redact PII (phone, Aadhaar/PAN, bank digits) before writing `ai_logs`, and apply rate limiting on public endpoints.

---

## Trust, Simulated Features & Known Limitations

- **Simulated & labelled in UI:** UPI payments, UPI AutoPay mandates, Soundbox settlements, insurer/TPA APIs, and email sending (Insuro drafts letters for you to copy or open in your mail app; it never sends emails autonomously).
- **Library honesty:** *"Library is growing; always verify with the insurer's latest wording."* Only policies with decoded `clauses` show clause-level X-rays until full PDFs are uploaded/ingested.
- **No Paytm brand assets:** `/superapp` is strictly labelled *"Sample super-app"* and *"Super-app integration (concept)"*.
- **IRDAI references:** Regulatory excerpts in `src/lib/demo/regulations.ts` include `TODO` notes to confirm exact circular clause numbers against the latest IRDAI PDFs.
- **Disclaimer:** Insuro is a hackathon prototype and does not provide financial or legal advice.
