# Insuro — Deployment, Demo Recording & Submission Guide

Target deadline: **16 Dec 2026, 11:59 PM IST** (Paytm Build for India AI Hackathon – Bengaluru, Paytm × devSemble).  
Repository: `scarsymmetry899/insuro`  
Live Production URL: `https://insuro-9zspwbfvt-abhitejachn-8733s-projects.vercel.app`  
devSemble Stage 1: `https://devsemble.com/hackathons/paytm-build-for-india-ai-hackathon-bengaluru-by-paytm#stages`

---

## 1. Deploy `scarsymmetry899/insuro` on Vercel

### 1.1 Project Import & Build Settings
1. Go to [vercel.com/new](https://vercel.com/new) and import **`scarsymmetry899/insuro`** from GitHub.
2. **Framework Preset:** Next.js (auto-detected).
3. **Root Directory:** `./` (repo root).
4. **Build & Output Settings** (leave defaults, matching `package.json`):
   - **Install Command:** `npm install`
   - **Build Command:** `npm run build` (`next build`)
   - **Output Directory:** `.next`
   - **Node.js Version:** `20.x` (or `22.x`).
5. **Do not deploy yet** — add Environment Variables first (next step).

### 1.2 Environment Variables (copy from `.env.local`)
In Vercel → **Project Settings → Environment Variables** (select **Production**, **Preview**, and **Development** as needed; never commit secrets):

| Variable | Required? | Value / Notes |
|---|---|---|
| `NEXT_PUBLIC_APP_URL` | Recommended | `https://insuro-9zspwbfvt-abhitejachn-8733s-projects.vercel.app` (verified live production URL) |
| `DEMO_MODE` | Yes | `true` |
| `ADMIN_SECRET` | Yes | Copy from `.env.local` (protects `/admin` actions) |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Copy from `.env.local` |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Copy from `.env.local` |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes | Copy from `.env.local` (server-side only) |
| `AI_PROVIDER` | Yes | `google` (default; or `openai` / `anthropic` / `gateway`) |
| `GOOGLE_GENERATIVE_AI_API_KEY` | Yes (if `google`) | Copy from `.env.local` |
| `AI_MODEL` | Optional | Leave blank for default or copy from `.env.local` |
| `AI_EMBEDDING_MODEL` | Optional | Leave blank for default or copy from `.env.local` |
| `OPENAI_API_KEY` | Optional | Only if using OpenAI |
| `ANTHROPIC_API_KEY` | Optional | Only if using Anthropic |
| `AI_GATEWAY_API_KEY` | Optional | Only if using Vercel AI Gateway |
| `VOICE_PROVIDER` | Optional | `sarvam` (automatically falls back to browser Web Speech if `SARVAM_API_KEY` is missing) |
| `SARVAM_API_KEY` | Optional | Copy from `.env.local` if using Sarvam STT/TTS |

Click **Deploy**, wait for the build to succeed, and if `NEXT_PUBLIC_APP_URL` was blank, set it to the assigned `https://<your-project>.vercel.app` URL and trigger a quick **Redeploy**.

### 1.3 Post-Deploy Smoke-Test Checklist
Run these checks on the live Vercel URL in a phone-sized viewport (`390×844` in Chrome DevTools) or on a real phone before recording:

- [ ] **Reset demo state:** Open `/admin`, enter `ADMIN_SECRET` if prompted, and run **Reset demo** so Rohan's sample state is clean.
- [ ] **Onboarding (`/onboarding`):** Click **Load Rohan Sample Demo** → lands cleanly on `/` with Rohan's Warangal family profile and policies.
- [ ] **Super-app concept (`/superapp`):** Insuro tile, cover-gap nudge, and `"Super-app integration (concept)"` label render cleanly.
- [ ] **Policy X-Ray (`/library/ingest` & `/policy/family-floater-care`):** Upload/ingest a PDF (or open `/policy/family-floater-care`); verify green benefits, red flags, fine print, citations (clause + page), and EN / हिन्दी / తెలుగు toggle.
- [ ] **Real Cover Value (`/policy/family-floater-care/value`):** Shows ₹5L sum insured vs. ~₹2.6L actual payout breakdown with `"Sample estimate"` label.
- [ ] **Compare (`/compare`):** Side-by-side comparison renders with real cover values.
- [ ] **Voice Quote (`/quote`):** Hindi/English voice or typed query returns recommendation + 30-minute locked price countdown + `"No calls"` promise.
- [ ] **Claim Helper (`/claims/new` & `/claims/clm-2048/documents`):** Ask `"Papa ko cataract surgery"` on `/claims/new` → cited answer; open `/claims/clm-2048/documents` → document checker flags blurry bill + tracker shows owners/dates.
- [ ] **Claim Advocate (`/claims/clm-2048/advocate`):** Rejection reasons extracted with **rebuttal text visible** (not hidden behind a chevron), IRDAI rule citation, letter draft, and `"You review and send"` label.
- [ ] **Renewals (`/renewals`):** AutoPay renewal re-check flags the 10% co-pay; one-tap **Pause** works and shows `"Simulated"` label.
- [ ] **Shop Shield (`/merchant/shop-shield`):** Cover toggles work and Telugu Soundbox announcement plays (or falls back to browser speech).
- [ ] **Admin (`/admin`):** AI logs table shows real LLM calls from your smoke test.

---

## 2. Shot-by-Shot Demo Video Recording Script (2:30–3:00, One Take)

### Recording Setup (2 minutes before hitting Record)
- **Viewport:** Chrome DevTools Device Toolbar at **390 × 844** (iPhone 12/14 size), or record directly on a phone over the Vercel URL.
- **Clean State:** Open `/admin` in a background tab and click **Reset demo** right before starting.
- **Pre-stage Tabs / Bookmarks:** Keep a real sample policy PDF handy on Desktop for `/library/ingest` if you want to show live upload, or start right from `/onboarding`.
- **Pace:** Speak clearly and keep moving — total target is **2:45** (fits comfortably in 2:30–3:00).

| Time | Route / Screen | Action on Screen | Voiceover Script (Read Naturally) |
|---|---|---|---|
| **0:00–0:15** | `/onboarding` | Start on `/onboarding`. Click **Load Rohan Sample Demo**. | *"Meet Rohan, 30, from Warangal. Insurance is usually an afterthought—until something goes wrong. Let's load Rohan's sample profile to see how Insuro turns insurance into default protection."* |
| **0:15–0:30** | `/superapp` | Navigate to `/superapp`. Point cursor to the Insuro tile and cover-gap nudge. | *"Inside a super-app concept, Insuro spots his protection gaps right away—his bike cover is ending and he has no accident cover—without a pushy sales call."* |
| **0:30–0:55** | `/library/ingest` → `/policy/family-floater-care` | Open `/library/ingest` (briefly show DPDP consent + PDF upload), then jump to `/policy/family-floater-care`. Tap a **red flag** and switch language **EN → हिन्दी / తెలుగు**. | *"Rohan uploads his family health policy. Real AI reads the full wording and sorts every clause into green benefits, ranked red flags, and fine print—each citing the exact clause number and page, explained in English, Hindi, or Telugu."* |
| **0:55–1:12** | `/policy/family-floater-care/value` → `/compare` | Open `/policy/family-floater-care/value`, scroll the breakdown, then tap to `/compare`. | *"His policy says ₹5 lakh cover, but for a knee surgery it actually pays around ₹2.6 lakh because of room-rent and co-pay caps. On Compare, he sees real payout value side-by-side against library policies."* |
| **1:12–1:28** | `/quote` | Open `/quote`. Tap mic (or type in Hindi): *"बिना room-rent limit वाला family plan दिखाओ"*. Show recommendation + 30-min lock. | *"Using voice in Hindi, he asks for a family plan with no room-rent limit. Insuro recommends a plan, locks the price for 30 minutes, and promises zero spam calls."* |
| **1:28–1:52** | `/claims/new` → `/claims/clm-2048/documents` | On `/claims/new`, ask *"Papa ko cataract surgery"*. Show cited answer, then open `/claims/clm-2048/documents`. | *"When his father needs cataract surgery, Rohan asks Claim Helper. Insuro checks his saved policy, confirms it's partly covered with a payout estimate and watch-outs, and flags a blurry bill page before he submits."* |
| **1:52–2:18** | `/claims/clm-2048/advocate` | Open `/claims/clm-2048/advocate`. Scroll to show extracted rejection reasons, **visible rebuttal text** with clause + IRDAI citations, and the letter draft. | *"If a claim is rejected, Claim Advocate reads the rejection letter, rebuts every reason using exact policy clauses and IRDAI rules, and drafts a firm letter that Rohan reviews and sends himself."* |
| **2:18–2:32** | `/renewals` | Open `/renewals`. Highlight the new 10% co-pay alert and tap **Pause** on the simulated AutoPay mandate. | *"Before AutoPay renews his policy, Insuro re-checks the updated wording, catches a new 10% co-pay, and lets Rohan pause the mandate in one tap."* |
| **2:32–2:48** | `/merchant/shop-shield` | Open `/merchant/shop-shield`. Toggle a cover and trigger the Telugu Soundbox confirmation. | *"And for merchants, Shop Shield deducts micro-cover from daily settlements and confirms protection on the Soundbox in Telugu."* |
| **2:48–2:58** | `/admin` | Briefly switch to `/admin` showing real AI call logs. | *"Every step is powered by live AI with verified citations, DPDP consent, and full audit logs. Insuro—insurance, by default."* |

### Upload to Google Drive
1. Save the recording as `Insuro_Demo_Paytm_Hackathon.mp4` (1080p or 720p, clear audio).
2. Upload to Google Drive → Right-click → **Share** → **General access: Anyone with the link (Viewer)**.
3. Copy the share link and test it in an **Incognito/Private browser window** to confirm it plays without login.

---

## 3. Pre-Submission Checklist — Deadline: **16 Dec 2026, 11:59 PM IST**

Complete and verify every item **before 11:30 PM IST** to leave a 30-minute buffer:

- [ ] **1. Paytm ₹10 UPI Task Screenshot (Abhi):**
  - Complete the ₹10 Paytm UPI task via the official hackathon referral link.
  - Take a clear screenshot showing the completed transaction/confirmation.
- [ ] **2. Public Google Drive Demo Video Link:**
  - 2:30–3:00 video uploaded, sharing set to **Anyone with the link → Viewer**, verified in an Incognito window.
- [ ] **3. Live Vercel URL:**
  - Verified live production URL: `https://insuro-9zspwbfvt-abhitejachn-8733s-projects.vercel.app`
  - `scarsymmetry899/insuro` deployed on Vercel with all required env vars from `.env.local`.
  - Smoke-test checklist (§1.3) passed on the live URL.
- [ ] **4. GitHub Repository Visibility (`scarsymmetry899/insuro`):**
  - Confirm all final commits are pushed and `.env.local` / secrets are **not** in git history (`git status` clean, `.gitignore` covers `.env*`).
  - **Only after Abhi's explicit approval:** switch `scarsymmetry899/insuro` visibility to **Public** in GitHub → Settings → Danger Zone → Change repository visibility (if required by the devSemble form).
- [ ] **5. devSemble Submission Form Review (Abhi):**
  - Open `https://devsemble.com/hackathons/paytm-build-for-india-ai-hackathon-bengaluru-by-paytm#stages`.
  - Verify all 8 points of the Stage 1 one-page pitch (Team & Theme, Customer & Problem, The Idea & AI core, Market & Capture with cited sources, Why Paytm, Regulatory & Partner Route, 30–60 day First Pilot, What You Need).
  - Paste the **Vercel URL**, **GitHub repo URL**, **public Google Drive video link**, and attach the **₹10 Paytm UPI task screenshot**.
  - Final review by Abhi → **Submit before 16 Dec 2026, 11:59 PM IST**.
