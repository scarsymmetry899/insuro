# Insuro — Full Build Prompt (v1, for Abhi's approval)

## 0. Context
Build **Insuro**, a voice-first AI insurance app for India, for the **Paytm Build for India AI Hackathon – Bengaluru** (Insurance theme: "from afterthought to default"). Team lead: Abhi Teja.

Hackathon rules that shape the build:
- AI has to be the core of the product. If you removed the AI, the product shouldn't work.
- The Stage 1 submission needs a one-page pitch, a demo link (Google Drive), a GitHub repo, and the Paytm task screenshot. Registration closes **16 Dec 2026, 11:59 PM IST**.
- Shortlisted teams have to show a **working prototype of the core journey** on 20 Dec. Mock screens or a slide walkthrough won't count.

**Design:** match the approved v2 "dark navy premium" set in `/workspace/insuro/prototype-v2/` exactly, including the hero shot, the 8 screens and the 3D assets in `assets3d/clean/`. Details:
- Brand: "insuro." with the shield-and-check mark
- Colours: midnight navy and indigo, with an electric-indigo accent and an aqua accent
- Fonts: Manrope, with Noto Sans Devanagari and Noto Sans Telugu
- Style: glass cards, soft gradient glows, light grain, 3D illustrations, progress rings
- Mobile-first web app (PWA), 390px wide frame. On desktop it shows inside a phone frame beside the pitch hero.

All data is fictional sample data, and the app says so. Never use the Paytm logo. Use a "Sample super-app (concept)" label where Paytm integration is shown.

## 1. Tech stack
- **Frontend:** Next.js (App Router), TypeScript, Tailwind and Framer Motion. Installable as a PWA.
- **Backend:** Next.js API routes on Vercel.
- **Database, auth and file storage:** Supabase (Postgres, Storage for claim documents, and pgvector for policy embeddings).
- **AI:**
  - an LLM for reasoning and answers, through Vercel AI Gateway or the AI SDK
  - Indic speech-to-text and text-to-speech for Hindi, Telugu and English, using Sarvam AI (preferred for Indic languages) with ElevenLabs or the browser Web Speech API as a fallback
  - embeddings for policy search (RAG)
- **Payments:** a simulated UPI flow, including a UPI AutoPay mandate simulator (create, pause, cancel, debit history). It's clearly marked as a sandbox, and no real money moves.
- **Notifications:** in-app push-style toasts, plus a WhatsApp/SMS preview panel (simulated).
- **Hosting:** Vercel for the live demo URL and a public GitHub repo.

## 2. Core AI features (must work for real in the demo)

### F1. Voice-first quote ("Bolkar bataiye")
- The user taps the mic and speaks in Hindi, Telugu or English, for example "मेरे परिवार के लिए हेल्थ कवर चाहिए".
- Speech-to-text, then the LLM pulls out structured needs: product type (health, two-wheeler, shop, trip), family members and ages, city, vehicle details and budget. The AI then asks only for what's missing, by voice, in the same language.
- A quote engine (a rules table of sample insurers and premiums) returns the best match. The quote card shows the base price, GST and a **final price that's locked for 30 minutes** with a countdown, so there are no surprises at payment.
- The **"No calls, ever"** promise: the phone number is never collected at the quote stage.
- The reply is read back with text-to-speech in the user's language.

### F2. Policy explainer that cites clauses (RAG)
- The user uploads, or picks a sample, policy PDF (2 or 3 realistic sample wordings bundled in the app).
- The PDF is split into clause-sized pieces, embedded and stored in pgvector.
- Questions can be asked by voice or text, for example "Is my son's root canal covered?". The answer includes:
  - a plain-language verdict: Covered, Not covered or Partly covered
  - the **exact clause text quoted, with its clause number and page**, with the key phrase highlighted
  - an "Open page" button that jumps to the clause in a built-in PDF viewer
- **Guardrails:** if the answer isn't in the policy, the AI says so and offers a human. It never invents cover.
- **"Talk to a human"** hands off to a named specialist, showing the reply time and the chat context passed along.

### F3. Claim co-pilot and transparent timeline
- **Start a claim by voice:** "My father was admitted at Sample Hospital". The AI builds a document checklist for the policy type.
- **Document upload with AI checks:** OCR and vision on bills and discharge summaries pick up:
  - pages that are blurry or missing
  - dates that don't match (for example, the admission date against the bill date)
  - items the policy excludes, citing the clause
- **A 5-step timeline:** Submitted, Documents verified, Bill review, Approval decision, Money sent to bank. Each step has an **owner (name and role), an expected date and a status**.
- An **"Action needed"** card explains in plain words what's needed and why, with a one-tap re-upload.
- If a claim is declined, it shows the exact reason and the clause, and offers a one-tap appeal draft written by the AI.
- A progress ring with the expected payout amount and date.

### F4. Ask Insuro (always-on voice assistant)
- A voice bar on every screen works across all policies, for example "When does my bike cover renew?" or "What's my hospital limit?".
- It speaks Hindi, Telugu and English, detecting the language automatically.

## 3. Product features (working flows with sample data)

### F5. Home dashboard
- A protection score ring (for example 82/100), with the main gaps and a short "Improve score" list
- Renewal alerts, a policy list with statuses (Active, Renewing), the live claim card, and a floating voice button

### F6. UPI AutoPay renewal
- A policy card showing the renewal date, the locked price and a price breakdown
- A UPI AutoPay mandate toggle (simulated) with a 3-step timeline: details checked, reminder 3 days before, auto debit
- A "details up to date" check (vehicle, address, nominee)
- One-tap **Pause AutoPay** and **Cancel**, with no calls and no retention flow
- Debit history

### F7. Shop Shield (merchant cover)
- Shown inside a sample "business app" flow: a merchant profile with a verified badge
- Cover toggles for stock and goods, the QR/soundbox device and staff accident cover, with the premium updating live (about ₹312 a month in the sample)
- Payment from daily UPI settlements (simulated), and a soundbox-style voice announcement, "Shop Shield active", in Telugu or Hindi

### F8. Moment-of-need cover at checkout
- A sample flight or bus checkout with a ₹49 "Trip protection" toggle
- A cover offer right after a UPI payment succeeds ("Protect your 18 Dec trip for ₹19")
- Parametric promise: if the trip is delayed more than 3 hours, the refund goes automatically to UPI with no claim form (simulated trigger button for the demo)

### F9. Family health cover for Tier 2
- A family builder with avatars, an age for each member and a parent with a condition (for example, diabetes cover after a waiting period)
- Sum insured options (₹3L, ₹5L, ₹10L), cashless hospitals nearby (sample list for Warangal or Guntur), and monthly pay through UPI AutoPay
- An **"Explain this plan to my family"** button that gives a 60-second spoken explanation in Telugu or Hindi

## 4. Trust and compliance layer (pitch talking points, lightly built)
- IRDAI-style disclosures on the quote and buy screens. Insuro is positioned as a tech platform working through a licensed insurer or broker partner.
- DPDP Act: a consent screen when uploading documents, a clear purpose for each data use, and a "Delete my data" option.
- AI answers always carry their source clause, with a "not financial advice" note and a handoff to a human.
- No spam calls: the phone number is only used after purchase, for policy servicing.

## 5. Demo and admin
- **Demo mode toggle:** loads the sample persona "Rohan Sample" with policies, a live claim and an AutoPay mandate, and resets with one click.
- **Judge walkthrough** (3 minutes): voice quote in Hindi, then the price lock, then the policy question with the clause cited, then a claim document check that flags a blurry page, then the timeline, then AutoPay pause, then Shop Shield.
- An admin page to step a claim forward, trigger a delay payout, and view the AI logs (prompt, retrieved clauses, answer).

## 6. Data model (Supabase)
- users, family_members, policies (type, insurer, sum insured, premium, renewal date, PDF URL)
- policy_chunks (clause number, page, text, embedding)
- quotes (extracted needs, price breakdown, locked_until)
- claims (status, amount, expected date)
- claim_steps (owner name and role, due date, status, note)
- claim_documents (file, AI check results)
- mandates (UPI AutoPay: limit, frequency, status, debits)
- merchants (shop profile, cover options)
- conversations (language, transcript, cited chunks)

## 7. Out of scope for the hackathon
- Real insurer APIs, real underwriting, real KYC and real UPI money movement. These are simulated and labelled.
- Native Android and iOS apps. The PWA is enough.

## 8. What gets delivered
1. A live demo on Vercel and a public GitHub repo with a README covering architecture, setup and screenshots.
2. A 2–3 minute screen-recorded demo video on a public Google Drive link.
3. The one-page Stage 1 pitch PDF in the 8-point devSemble format.
4. Nothing is submitted on devSemble until Abhi has reviewed and approved it. The Paytm ₹10 UPI task is done by Abhi himself.

## 9. Build order (aimed at 16 Dec, 11:59 PM IST)
1. Day 1: app shell, design system matching v2, Supabase schema, sample data, Home, and the F1 voice quote.
2. Day 1–2: F2 RAG policy explainer and F3 claim co-pilot (the core AI journey).
3. Day 2: F6 AutoPay, F7 Shop Shield, F8 checkout add-on, F9 family cover, demo mode.
4. Day 2 evening: QA on mobile, record the demo, write the README, draft the pitch PDF for review.
