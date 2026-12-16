# Insuro — Stage 1 One-Page Pitch (8-Point Idea)

> **Event:** Paytm Build for India AI Hackathon – Bengaluru (Paytm × devSemble)
> **Status:** Draft for Abhi's review before Stage 1 submission (**16 Dec 2026, 11:59 PM IST**)

---

## 1. Team and Theme
- **Team Name:** Insuro
- **Team Lead:** Abhi *(TODO: add remaining team member names/roles, up to 3 total)*
- **Primary Theme:** *Insurance: from afterthought to default*
- **Cross-Cutting Plays:** *Conversations, not screens* & *Trust as a product feature*
- **One-Liner:** Insuro is an AI insurance expert for Bharat that decodes policy fine print in English, हिन्दी, and తెలుగు, surfaces the right cover at the moment of need, and fights claims alongside the user.

---

## 2. Customer and Problem
- **Target Customer:** Everyday Indian families in Tier 2/3 cities (e.g., Warangal) buying health, motor, or travel cover, and small UPI/Soundbox merchants whose shops, stock, and daily cashflows are unprotected.
- **How They Cope Today:** People buy policies through agents or checkout add-ons without reading 40–80 page English PDFs, rely on WhatsApp forwards or verbal promises, and discover hidden traps (room-rent caps, proportionate deductions, co-pays, waiting periods) only when a hospital bill is deducted or a claim is rejected.
- **What Is Broken:**
  1. **Opacity:** Headline "₹5L cover" often pays far less in real scenarios due to buried sub-limits and exclusions.
  2. **Language & UX barrier:** Insurance jargon is in dense legal English; Bharat prefers voice in Hindi or Telugu.
  3. **Zero claim support:** When a claim is queried or rejected, users have no affordable way to verify documents, cite IRDAI rules, or draft an escalation.
  4. **Spam & broken renewals:** Quote flows demand phone numbers and trigger sales calls; auto-renewals silently pass through new co-pays or exclusions.

---

## 3. The Idea (How AI Is Core)
Insuro turns insurance from a neglected PDF into an always-on, voice-first AI advocate across **buy, hold, renew, and claim**:
- **Policy X-ray & Real Cover Value:** Ingests public or user-uploaded policy PDFs/photos (via multimodal vision/OCR + LLM structured output), splits clauses, and classifies them into **green benefits**, **ranked red flags** (High/Med/Low), and **fine print**—each with a verified verbatim quote, clause number, page, and plain-language explanation in English, हिन्दी, or తెలుగు. Deterministic payout math then computes **Real Cover Value** for real scenarios (e.g., cataract, dengue, bike accident) after room-rent caps, consumables, and co-pay.
- **Moment-of-Need & Voice Buy:** Users speak in Hindi, Telugu, or English to get a **30-minute locked quote** with **"No calls"** (no phone number asked at quote stage), toggle ₹19/₹49 parametric trip cover on UPI/travel checkout, or configure Tier-2 family health with nearby cashless hospitals and a vernacular family explainer.
- **Claim Helper & Claim Advocate:** Users describe what happened by voice or text; AI matches the claim against their saved policy clauses, estimates payout, flags blurry/missing bills via OCR, and tracks the 5-step claim timeline. If a claim is queried or rejected, AI reads the rejection letter and builds a **point-by-point rebuttal** citing the policy's own clauses and IRDAI guidelines, drafting an editable letter for the user to review and send (Insuro never sends emails autonomously).
- **Why AI Is Non-Negotiable:** Remove the LLM and multimodal OCR/RAG pipeline, and Insuro stops working—clause classification, verified substring citations, claim-to-clause matching, document defect detection, and rejection rebuttal drafting cannot be hard-coded for arbitrary Indian policies.

---

## 4. Market and Capture
- **Target Segments:**
  1. **Retail UPI & Travel Users:** **7.4 crore (74M) Monthly Transacting Users (MTUs)** on Paytm (*Source: One 97 Communications Ltd. / Paytm Q1 FY26 & Q4 FY25 official earnings releases*) — addressable digital payment and travel-booking users for micro-trip, motor, and health cover.
  2. **Tier-2/3 Families:** Households across an under-penetrated market where non-life (health/motor/general) insurance penetration remains flat at **1.0% of GDP** (overall penetration **3.7% of GDP**; life at **2.7% in FY25**) (*Source: IRDAI Annual Report, FY 2023–24 & FY 2024–25*) — uninsured and under-insured families outside metros needing vernacular health & accident cover.
  3. **Offline Merchants:** **4.5 crore (45M) registered merchants**, including **1.24 crore+ subscription-paying merchant devices (Soundboxes)** (*Source: One 97 Communications Ltd. / Paytm Q1 FY26 & Q4 FY25 official earnings releases*) — Kirana and SME merchants needing Shop Shield stock, fire, burglary, and UPI-fraud cover.
- **Addressable Market:** India's overall insurance penetration stands at **3.7% of GDP**, with non-life (health/motor/general) penetration flat at **1.0% of GDP** (life at **2.7% in FY25**), while health insurance premiums reached **~₹1,27,454 crore in FY 2024–25** (*Source: IRDAI Annual Report, FY 2023–24 & FY 2024–25*).
- **12–24 Month Capture (Pilot → Scale):** Conversion funnel anchored on Paytm's **7.4 crore MTUs** and **1.24 crore+ Soundbox devices** via UPI payment-success/travel checkout nudges, AutoPay renewal X-rays, and Soundbox merchant opt-ins; exact capture targets to be calibrated from the 30–60 day pilot (`TODO: finalize 12–24 month capture % after pilot baseline`).

---

## 5. Why Paytm
- **Unmatched Distribution at High-Intent Moments:** With **7.4 crore (74M) MTUs** (*Paytm Q1 FY26 / Q4 FY25 official earnings releases*), Paytm already sits at the exact financial moments where insurance belongs—travel/ticket checkout (₹49 trip toggle), UPI payment-success screens (₹19 delay cover), and UPI AutoPay mandates (red-flag re-check before yearly debit).
- **Merchant & Soundbox Network:** Paytm's footprint of **4.5 crore (45M) registered merchants** and **1.24 crore+ subscription-paying Soundbox devices** (*Paytm Q1 FY26 / Q4 FY25 official earnings releases*) enables **Shop Shield**—micro-cover (e.g., fire, stock, burglary, UPI fraud) funded via small daily settlement deductions and confirmed in the merchant's local language (Telugu/Hindi) right on the Soundbox.
- **Trust & Retention Flywheel:** Turning a payments super-app into a transparent **Policy Vault + Claim Advocate** drives repeat engagement beyond transactions, without spam calls.
- **Prototype Boundary:** Our prototype demonstrates this via a clearly labelled **"Sample super-app"** / **"Super-app integration (concept)"** screen (`/superapp`) with **no Paytm logo or brand assets**.

---

## 6. Regulatory and Partner Route
- **Insurance Distribution (IRDAI):** Insuro operates strictly as a **technology and AI intelligence layer** integrated with an **IRDAI-licensed Insurance Broker or Corporate Agent** partner (who holds the distribution licence, collects KYC/proposal data at policy issuance, and earns regulated commission). Insuro provides policy decoding, comparison, and post-sale claim assistance—never acting as an unlicensed intermediary or giving formal legal/financial advice.
- **Payments & Mandates (RBI / NPCI):** All premium collections, parametric delay payouts, UPI AutoPay mandates (pause/cancel/red-flag re-check), and merchant settlement deductions run through licensed **NPCI UPI / AutoPay** rails via the payment partner. *(Simulated and visibly labelled "Simulated" in the hackathon prototype.)*
- **Data Privacy & AI Guardrails (DPDP Act):**
  - Explicit **per-purpose consent** before processing any uploaded policy, bill, or rejection letter.
  - Private storage bucket with signed URLs and one-tap **"Delete my data"** control.
  - Zero-hallucination guardrail: every coverage claim cites clause number, page, and verified verbatim text; if uncertain, Insuro states **"I don't know"** and offers a human handoff.
  - **No phone number at quote stage** ("No calls") to eliminate unsolicited telemarketing.

---

## 7. First Pilot (30–60 Days)
- **Scope:** Deploy Insuro's **Policy X-ray + Moment-of-Need Trip/Bike Renewal + Claim Helper** inside a controlled cohort (`TODO: define cohort size with Paytm/partner, e.g., 5,000–10,000 users in one Tier-2 city such as Warangal or Pune`) alongside an IRDAI-licensed partner.
- **One Metric That Proves or Kills the Idea:** **X-ray-to-Action Conversion Rate** — the percentage of users who upload/inspect a policy (or receive a renewal red-flag alert) and subsequently complete a high-intent protection action (switching/buying a policy, enabling trip cover, or generating a Claim Helper/Advocate pack) within 14 days, **without** a telecalling team.
- **Target:** `TODO: confirm realistic pilot target with mentor/team (e.g., ≥ 8%–12% X-ray-to-action conversion and ≥ 95% citation verification accuracy across real uploaded PDFs)`. If users drop off after reading the X-ray and still require human sales calls to convert, the core "self-serve AI trust" thesis fails and must be pivoted.

---

## 8. What You Need
- **Partners:** 1 IRDAI-licensed broker or corporate agent partner (for live quote/issuance APIs and compliant servicing) + 1–2 insurers willing to pilot parametric UPI trip-delay and micro-merchant Shop Shield wordings.
- **Data & Infra Access:** Sandbox access to super-app checkout/UPI-success placement, UPI AutoPay mandate webhooks, and Soundbox TTS notification hooks (for merchant settlement confirmations).
- **People & Budget:** Core engineering/AI team (2–3 builders for LLM/OCR pipeline, Next.js/PWA, and Sarvam AI vernacular voice), plus `TODO: specify modest 60-day pilot budget for Gemini/Sarvam API inference, Supabase hosting, and IRDAI compliance review`.
