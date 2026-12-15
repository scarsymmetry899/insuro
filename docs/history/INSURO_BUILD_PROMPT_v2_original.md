# Insuro — Full Build Prompt v2 (for Abhi's approval)

**One line:** Insuro is an AI insurance expert for Bharat. It reads the fine print of every Indian policy, tells you in your own language what you're really covered for, helps you buy the right cover at the moment you need it, and fights your claim alongside you.

**Tagline:** Insurance, by default.
**Event:** Paytm Build for India AI Hackathon – Bengaluru (Insurance theme, plus the "Conversations, not screens" theme). Registration closes 16 Dec 2026, 11:59 PM IST. The demo day is 20 Dec, and the judges need a working prototype. Slides alone won't count.
**AI is the core:** take the AI out and nothing is left. It reads the policies, flags the risks, matches claims to clauses and argues your case.

---

## 1. Design (approved)
Match the approved v2 "dark navy premium" set (`/workspace/insuro/prototype-v2/`):
- Colours: midnight navy and indigo, with an electric-indigo accent and an aqua accent. Benefits use a **green** pill, red flags a **red/coral** pill, and fine print a **grey/amber** pill.
- Fonts: Manrope for Latin text, Noto Sans Devanagari and Noto Sans Telugu for Indic text.
- Style: glass cards, gradient glows, 3D assets from `assets3d/clean/`, and progress rings.
- Brand: "insuro." with the shield-and-check mark.
- A mobile-first PWA in a 390px frame. On desktop it shows inside a phone mockup.
- All data is fictional sample data, and the app says so. No Paytm logo. Paytm touchpoints are labelled "super-app integration (concept)".

## 2. Tech stack
- **App:** Next.js (App Router), TypeScript, Tailwind and Framer Motion, hosted on Vercel, with a public GitHub repo.
- **Data:** Supabase (Postgres, Storage, and pgvector for clause embeddings).
- **AI:**
  - an LLM through the AI SDK, with structured JSON output for clause sorting
  - embeddings for clause search
  - vision and OCR for bills and documents
- **Voice:** Sarvam AI speech-to-text and text-to-speech for Hindi, Telugu and English, with a browser speech fallback.
- **Simulated (and labelled):** UPI payments, the UPI AutoPay mandate, Soundbox settlement, insurer APIs and email sending. The AI drafts emails; the user copies them or opens them in their own mail app.

---

## 3. Modules and features

### M1. Policy Library: "every Indian policy, decoded"
- **Categories:** health (individual, family floater, senior citizen, top-up and super top-up, critical illness), motor (car and two-wheeler: comprehensive, third-party only, own damage, add-ons), life (term, endowment, ULIP), travel (domestic and international), personal accident, home, shop and SME, and cyber.
- **Ingestion pipeline:**
  - a list of insurers taken from IRDAI's list of registered insurers
  - collectors that fetch each insurer's public policy wording PDFs and one-page Customer Information Sheets (CIS), which insurers have to publish
  - for each PDF: extract the text, split it into clauses, embed the clauses, then let the AI sort and score them
  - each policy record stores its source URL, the date it was fetched, its version and its IRDAI UIN (Unique Identification Number) where printed
- **Demo scope:** a curated starter set of about 40–60 real public policy wordings across every category, plus a live "Add any policy PDF or URL" button that runs the pipeline in front of the judges.
- **Search and filters:** by category, insurer, premium band, sum insured, claim settlement ratio (only if sourced from a public report, with the source shown) and red-flag count.
- **Honesty note in the app:** "Library is growing; always verify with the insurer's latest wording." There is no claim to cover "all" policies until we actually do.

### M2. Policy X-ray: green benefits, red flags and fine print
For any policy, in the library or uploaded by the user:
- **Green benefits:** what's covered, sorted into groups (hospitalisation, day care, pre- and post-hospitalisation, restoration, no-claim bonus, AYUSH, maternity, zero depreciation, roadside assistance, terminal illness, and so on).
- **Red flags, ranked by severity (High, Medium, Low):**
  - room-rent caps and proportionate deductions
  - disease-wise sub-limits and co-pay
  - waiting periods (initial, specific disease, pre-existing disease) and permanent exclusions
  - zonal pricing and co-pay
  - consumables not covered
  - depreciation, and no-claim bonus loss rules
  - suicide and other exclusion clauses, and moratorium periods
  - claim intimation deadlines and short document windows
  - "reasonable and customary charges" clauses
  - auto-renewal and cancellation terms
- **Fine print:** neutral but important terms, such as the free-look period, the grace period and the portability rules.
- **Every point** shows the clause number, the page, the exact quoted text, a one-line plain-language explanation (with Hindi and Telugu translations) and a "why it matters" example.
- **Real Cover Value:**
  - The headline sum insured is set against the **effective payout** for common scenarios: cataract, a knee replacement, dengue hospitalisation, heart surgery, a bike accident and a trip delay.
  - Example: "₹5L cover, but the room-rent cap and co-pay mean a ₹3.5L knee surgery pays about ₹2.6L." The maths is shown step by step.
  - Scenario costs are labelled as sample estimates. Users can enter their own hospital's estimate.
- **Insuro Score** (0–100) for each policy: coverage breadth, red-flag weight, value for money, and claim ease. The method is explained in the app.
- **Side-by-side compare:** 2–3 policies compared on real cover value, red flags and benefits, not just premium.

### M3. Buy: the right cover at the right moment
- **Voice quote:** speak in Hindi, Telugu or English. The AI works out what you need, asks only for what's missing, and recommends based on real value and red flags.
- **Locked final price:** base price, plus GST, equals the final price, locked for 30 minutes with a countdown. No changes at payment.
- **No calls, ever:** the phone number isn't asked for at the quote stage.
- **Moment-of-need cover (from my earlier suggestions):**
  - a ₹49 trip-protection toggle at flight or bus checkout
  - a ₹19 cover offer on the UPI payment-success screen ("Protect your 18 Dec trip")
  - parametric delay cover: if a trip is delayed more than 3 hours, money goes to UPI automatically with no claim form (a simulated trigger for the demo)
- **Family health for Tier 2:** a family builder, sum insured options, nearby cashless hospitals (a sample list for Warangal or Guntur), and an "Explain this plan to my family" voice explainer in Telugu or Hindi.

### M4. My Policies: a vault and a protection score
- Add policies by uploading a PDF, taking a photo, or picking one from the library. Each policy is X-rayed automatically.
- The home dashboard shows:
  - a protection score ring with cover-gap nudges, such as "No personal accident cover" or "Your health cover is under 10% of your income"
  - renewal alerts
  - a live claim card
  - the voice button
- Nominee and family details, with documents kept in one place.

### M5. Claim Helper mode: "Tell me what happened"
- Describe the problem by voice or text, for example "My mother needs cataract surgery next week" or "Someone hit my parked car".
- The AI picks the matching saved policy and answers:
  - **Covered?** Yes, No or Partly, with the clauses cited.
  - **How much you'll actually get:** the payout estimate, with sub-limits and co-pay applied.
  - **What's included and what isn't:** consumables, pre- and post-hospitalisation, and so on.
  - **Red flags for this claim:** deadlines, waiting periods, and network or non-network hospitals.
  - **Best way to proceed:** cashless or reimbursement, the steps in order, who to call or notify, and by when.
  - **A document checklist** tailored to the claim.
- **Document checker:** OCR and AI checks flag blurry or missing pages, mismatched dates and names, and items on the bill that are excluded.
- **Claim tracker:** a 5-step timeline with an owner (name and role), an expected date and a status for each step. An "Action needed" card explains in plain words, with a one-tap fix. Alerts are sent at each step.
- **Talk to a human:** a handoff with the full context passed along whenever the AI isn't sure. It never invents cover.

### M6. Claim Advocate mode: "Insuro argues for you"
- An expert assistant drafts:
  - the claim notice to the insurer or TPA
  - replies to queries and requests for documents
  - an escalation to the insurer's grievance officer
  - a complaint on IRDAI's Bima Bharosa portal
  - a complaint to the Insurance Ombudsman
  - a reply to a partial deduction or a rejection
- **Argument builder:** it takes the rejection or query letter (upload or photo), pulls out each reason, then rebuts them point by point using the policy's own clauses and the applicable IRDAI rules and guidelines (only sources stored in the knowledge base, cited by name). It marks how strong each argument is and lists any evidence still needed.
- Tone options: polite, firm or formal escalation. Languages: English, Hindi and Telugu.
- **Escalation timeline:** when each next step becomes possible, for example "Escalate to the Ombudsman if there's no resolution in 30 days", with reminders.
- **The user always reviews, edits and sends.** Insuro never sends anything itself. A disclaimer says it isn't legal advice.

### M7. Renewals: UPI AutoPay done right
- A UPI AutoPay mandate card (simulated) with the limit, how often it charges, and the next debit date
- A reminder 3 days before, a re-check of the policy's red flags before renewing ("Your new wording adds a co-pay"), and a "details up to date" check
- One-tap **Pause** and **Cancel**, with no retention calls. Debits stop the moment you cancel.
- Debit history

### M8. Shop Shield: cover for the merchant's business (from my earlier suggestions)
- Shown inside a sample merchant business app: a shop profile with a verified badge
- Cover toggles for stock, the QR/Soundbox device and staff accident cover, with the premium updating live (about ₹312 a month, or ₹3 a day)
- Paid from daily UPI or Soundbox settlements (simulated). The Soundbox voice announces "Shop Shield active" in Telugu or Hindi.
- Claims through the same Claim Helper and Advocate.

### M9. Super-app integration concept (Why Paytm, from my earlier suggestions)
- An Insuro tile on the super-app home with a cover-gap nudge
- Cover offered on the payment-success screen and at travel checkout
- UPI AutoPay for renewals and Soundbox settlement for merchants
- Pitch angle: Paytm already reaches 500M+ users and the merchants with Soundboxes; Insuro turns every payment moment into protection. (Any Paytm user numbers in the pitch must come from a public source and be cited.)

### M10. Ask Insuro: a voice assistant everywhere
- A voice bar on every screen that works across all modules and auto-detects Hindi, Telugu or English
- It answers only from the user's policies and the library, always with a citation

---

## 4. Trust and compliance
- **Distribution route:** Insuro works as a tech platform through an IRDAI-licensed broker or corporate agent partner (the regulatory slide in the pitch).
- **DPDP Act:** clear consent for each purpose when documents are uploaded, a "Delete my data" option, and documents encrypted in storage.
- **AI guardrails:**
  - every answer cites its source clause or rule
  - when unsure, it says "I don't know" and offers a human
  - no invented cover, payouts or legal claims
  - a disclaimer that this isn't financial or legal advice
- **No spam:** contact details are used only for servicing a policy the user has bought.
- The library shows the source and fetch date of every document.

## 5. Data model (Supabase)
- insurers, policies (category, UIN, source URL, fetched date, version, Insuro score)
- policy_clauses (clause number, page, text, embedding, type: benefit, red flag or fine print, severity, plain-language explanation in English, Hindi and Telugu)
- scenarios and cover_value_results
- users, family_members, user_policies
- quotes (needs, breakdown, locked_until)
- claims, claim_steps (owner, due date, status), claim_documents (AI checks)
- advocate_letters (type, tone, language, arguments with citations, status)
- mandates, merchants
- conversations (transcript, language, citations)
- regulations (IRDAI rules and guidelines used for arguments, with source links)

## 6. Demo mode and judge walkthrough (3–4 minutes)
1. Sample persona "Rohan" from Warangal. On the super-app home, the Insuro tile shows his cover gap.
2. He uploads his health policy. The X-ray shows 14 benefits, 5 red flags and the real cover value: "₹5L becomes about ₹3.6L for surgery".
3. He compares it with 2 library policies and switches through a Hindi voice quote at a locked price.
4. Claim Helper: "Papa ko cataract surgery" gives covered or not, the payout estimate, a checklist and the best way to proceed. A blurry bill page gets flagged.
5. Claim Advocate: he uploads a rejection letter. The AI rebuts it point by point, with clauses and an IRDAI rule cited, in a firm tone, plus the escalation timeline.
6. Renewal through UPI AutoPay with the red-flag re-check, then Pause.
7. Shop Shield: the Soundbox announces in Telugu.
- A one-click reset, and an admin page to move a claim forward, trigger a delay payout and view the AI logs.

## 7. Deliverables (nothing submitted without Abhi's approval)
1. A live Vercel demo and a public GitHub repo with a README (architecture, setup, screenshots).
2. A 2–3 minute demo video on a public Google Drive link.
3. The one-page Stage 1 pitch in the 8-point devSemble format.
4. Abhi does the Paytm ₹10 UPI task and screenshot himself.

## 8. Out of scope for the hackathon
- Real insurer, UPI or email sending integrations (simulated and labelled)
- Full coverage of every Indian policy on day one (the pipeline grows the library)
- Native apps

## 9. Build order (aimed at 16 Dec, 11:59 PM IST)
1. App shell, v2 design system, schema, policy ingestion pipeline, and the first 20 policies.
2. Policy X-ray, real cover value and compare, which together are the hero feature.
3. Claim Helper, the document checker and the tracker.
4. Claim Advocate letters and the argument builder.
5. Voice quote, the locked price, My Policies and home.
6. AutoPay, Shop Shield, checkout cover and the super-app concept screens. Expand the library to 40–60 policies.
7. Demo mode, QA on mobile, recording, README, and the pitch draft for Abhi's review.
