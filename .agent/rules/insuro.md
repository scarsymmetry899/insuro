# Insuro workspace rules (Antigravity)

- Follow AGENTS.md. Spec: docs/01_PRODUCT_SPEC.md (its §0 Resolutions wins). Plan: docs/03_BUILD_PLAN.md, phase by phase, tick boxes.
- Match design/screens/*.png and design/source/*.html; tokens in docs/02_DESIGN_SYSTEM.md.
- AI must do the core work for real (policy X-ray, claim helper, document checks, advocate). No hard-coded AI answers.
- Every cover statement cites clause + page; verify quotes; say "I don't know" when unsure.
- UPI, AutoPay, Soundbox, insurer APIs, email sending are simulated and labelled "Simulated". No real payments.
- Insuro never sends emails/complaints; the user reviews and sends.
- DPDP: consent before processing uploads, Delete my data, private storage.
- No Paytm logo. Super-app is "Sample super-app" / "Super-app integration (concept)". Fictional sample data labelled "sample".
- Never claim the library has all policies; show the honesty note. No invented statistics.
- Fixes: Library Family Floater Care ₹10L → ₹5L; spacing on 05, 07, 15; show rebuttal text on 12.
- Secrets only in .env.local; never commit them.
- Do not submit to the hackathon, send messages, or change repo visibility.
- Before finishing a phase: build + lint pass, compare with mockups, commit.
