# 02 · Design System (extracted from the lighter mockups)

Source of truth: [\`design/source/base.css\`](../design/source/base.css) and the per-screen HTML in [\`design/source/bare_NN_*.html\`](../design/source/) (self-contained: each file inlines \`base.css\`). Renders: [\`design/screens/\`](../design/screens/). 3D assets: [\`design/assets/3d/\`](../design/assets/3d/).

The mockups are drawn at **390 × 844 (CSS px)** inside a phone frame, rendered at 3x (PNG is 1272 × 2634 including the frame). Build the app mobile-first at a 390px content width; on desktop centre it in a phone frame (max width ~430px) on the navy stage background.

## 1. Colour tokens

| Token | Value | Use |
|---|---|---|
| \`--navy-950\` | \`#05081A\` | deepest background |
| \`--navy-900\` | \`#080D24\` | dark background |
| \`--navy-850\` | \`#0C1230\` | dark surfaces |
| \`--navy-800\` | \`#111A42\` | dark cards |
| \`--navy-700\` | \`#1A2660\` | dark raised |
| dark screen gradient | \`linear-gradient(180deg,#0A0F2C 0%,#06091C 100%)\` + indigo/aqua radial glows | \`.s.dark\` |
| hero card gradient | \`linear-gradient(170deg,#0A0F2C,#121A4A 70%,#18225E)\` | hero/summary cards on dark and light screens |
| \`--indigo\` | \`#4B5BFF\` | primary accent |
| \`--indigo-600\` | \`#3B49E6\` | primary accent (pressed / text on light) |
| \`--indigo-400\` | \`#7C88FF\` | light indigo accent, gradients |
| indigo text on light chip | \`#3340C9\` on \`#EEF0FF\` | \`.chip.soft\` |
| \`--aqua\` | \`#43E3D0\` | secondary accent, logo dot, score rings |
| \`--aqua-600\` | \`#12B5A3\` | aqua pressed |
| aqua light | \`#7DF0E1\`, \`#2FD3C0\`, \`#2BC4B2\`, \`#16B5A4\` | aqua buttons, rings, toggles |
| aqua text on dark chip | \`#7FE9DC\` | \`.dark .chip.ok\` |
| \`--ink\` | \`#0B1130\` | primary text on light |
| \`--ink-2\` | \`#3A4368\` | secondary text |
| \`--muted\` | \`#6B7394\` | muted text (also \`#5B6386\`, \`#8A91AE\`) |
| \`--line\` | \`#E6E9F5\` | borders on light |
| \`--paper\` | \`#F4F6FC\` | page background base |
| light screen gradient | \`linear-gradient(180deg,#F7F8FD 0%,#EEF1FA 100%)\` + soft indigo/aqua radial glows | \`.s.light\` |
| \`--ok\` | \`#16B37E\` | success |
| \`--warn\` | \`#F5A524\` | warning |
| \`--danger\` | \`#E5484D\` | danger |

### Semantic pills (benefits / red flags / fine print)
| Pill | Light screen | Dark screen |
|---|---|---|
| Benefit (\`.chip.ben\`) | bg \`#E2F7EF\`, text \`#0B7A55\`, border \`#C6EEDD\` | bg \`rgba(62,214,168,.15)\`, text \`#6EE7BE\`, border \`rgba(62,214,168,.28)\` |
| Red flag (\`.chip.red\`) | bg \`#FFECEE\`, text \`#C2323A\`, border \`#FFD3D6\` | bg \`rgba(255,107,107,.15)\`, text \`#FF9A9A\`, border \`rgba(255,107,107,.3)\` |
| Fine print (\`.chip.fine\`) | bg \`#F1F2F7\`, text \`#5B6386\`, border \`#E1E4EF\` | bg \`rgba(255,255,255,.08)\`, text \`#C6CBE3\`, border \`rgba(255,255,255,.14)\` |
| Fine print, amber (\`.chip.fine.amb\`) | bg \`#FFF3DC\`, text \`#9A6208\`, border \`#F8E1B0\` | bg \`rgba(245,165,36,.15)\`, text \`#FFCB73\`, border \`rgba(245,165,36,.28)\` |
| Severity High | red pill | red pill |
| Severity Medium | amber pill | amber pill |
| Severity Low | grey fine-print pill | grey pill |

Benefit pills carry a check icon, red-flag pills a flag icon, fine-print pills a small document/info icon.

## 2. Typography
- Latin: **Manrope** (weights 500, 600, 700, 800; 800 is dominant, 700 next).
- Hindi: **Noto Sans Devanagari** (class \`.hi\`). Telugu: **Noto Sans Telugu** (class \`.te\`). Font stack: \`'Manrope','Noto Sans Devanagari','Noto Sans Telugu',sans-serif\`. Use \`next/font/google\`.
- Numbers: \`.num\` = \`font-variant-numeric: tabular-nums; letter-spacing: -.03em\`. Use for ₹ amounts, scores, countdowns.
- Scale (px, from the mockups): display 30 · screen title \`.h-title\` 26 / 800 / -0.03em / line-height 1.15 · section 19 · body 15–16 · secondary 13–13.5 · caption 11.5–12 · micro/labels 10.5–11 · eyebrow 11 / 800 / uppercase / letter-spacing .14em.
- Keep copy short: the lighter revision removed paragraphs in favour of chips, numbers and one-line explanations. Max ~2 lines of body text per card.

## 3. Spacing, radii, elevation
- Screen side padding: **20px** (\`.content\`). Status bar area height 54px (only relevant inside a phone frame).
- Gaps used most: 6, 9, 5, 10, 4, 8, 7, 12px. Card internal padding ≈ 14–18px. Vertical gap between cards ≈ 12–14px.
- Radii: pills **999px**; buttons **18px**; icon buttons **14px**; inner tiles 16–20px; cards **24px** (glass); tab bar **26px**; logo mark 10px (≈31% of size); phone screen 48px (frame only).
- Glass card, light (\`.glass\`): \`background: rgba(255,255,255,.72); backdrop-filter: blur(22px) saturate(160%); border: 1px solid rgba(255,255,255,.9); box-shadow: 0 1px 0 rgba(255,255,255,.9) inset, 0 14px 34px -16px rgba(18,26,80,.28), 0 2px 6px rgba(18,26,80,.05); border-radius: 24px\`.
- Glass card, dark (\`.dglass\`): \`background: linear-gradient(160deg,rgba(255,255,255,.11),rgba(255,255,255,.045)); backdrop-filter: blur(24px) saturate(150%); border: 1px solid rgba(255,255,255,.13); box-shadow: inset 0 1px 0 rgba(255,255,255,.18), 0 20px 40px -20px rgba(0,0,0,.7); border-radius: 24px\`.
- Subtle grain overlay (optional): fractal-noise SVG at ~5% opacity, \`mix-blend-mode: overlay\`.

**Fix in build (R3):** screens 05, 07 and 15 have small spacing inconsistencies. Use one rhythm: 20px side padding, 12px between cards, 16px card padding, and reserve space at the bottom for the fixed CTA (CTA height 56px + 22px bottom + 12px gap) so content never sits under it.

## 4. Components
| Component | Spec |
|---|---|
| **Logo** | Rounded-square mark, \`linear-gradient(145deg,#7C88FF,#3B49E6 60%,#222C9E)\`, white shield outline + aqua \`#7DF0E1\` check; wordmark "insuro" 800, -0.035em, with an aqua ".". SVG paths in \`design/source/build.py\` → \`mark()\`. |
| **Primary button** (\`.btn.pri\`) | 56px tall, radius 18, white 800/16px text, \`linear-gradient(135deg,#6B78FF 0%,#4452F0 50%,#2E39C9 100%)\`, shadow \`0 16px 30px -12px rgba(59,73,230,.7)\`, top gloss. |
| **Aqua button** (\`.btn.aqua\`) | dark text \`#04141A\`, \`linear-gradient(135deg,#7DF0E1,#2FD3C0 60%,#16B5A4)\`, shadow \`0 16px 34px -12px rgba(67,227,208,.6)\`. Used for positive CTAs ("See real cover value", "Compare on real value", "आगे बढ़ें"). |
| **Secondary button** | light: white bg, border \`#E1E5F2\`; dark (\`.dsec\`): \`rgba(255,255,255,.08)\`, border \`rgba(255,255,255,.16)\`. |
| **Icon button** (\`.iconbtn\`) | 40×40, radius 14 (back chevron, shield, mic). |
| **Chip / pill** (\`.chip\`) | radius 999, padding 6×11, 11.5px/700; small variant \`.sm\` 10.5px, padding 4×8. |
| **Segmented control / tabs** | pill container; active tab filled white (light) or indigo; used for Benefits/Red flags/Fine print, EN/हिन्दी/తెలుగు, Polite/Firm/Formal. |
| **Score ring** | circular progress ring, gradient stroke aqua→indigo (\`linear-gradient(180deg,#7DF0E1,#6B78FF)\`), score number in the centre, colour shifts to amber/red for lower scores. Sizes ~44px (list) to ~110px (dashboard). |
| **Progress / stacked bar** | rounded bar segmented into paid (aqua) and deductions (coral hatched, amber, violet) — Real Cover Value. |
| **Glass card** | see §3; list cards on dark screens are \`.dglass\`. |
| **Hero card** | dark gradient card (\`linear-gradient(170deg,#0A0F2C,#121A4A 70%,#18225E)\`) used on light screens for the key numbers (X-ray verdict, claim payout). |
| **Timeline** | vertical 5-step claim journey with owner avatar initials, date, status dot (done = aqua/green, current = indigo, pending = grey). |
| **Voice orb / waveform** | large circular mic button with aqua/indigo glow and waveform bars (screen 08); tab-bar centre voice button. |
| **Bottom tab bar** (\`.tabbar\`) | floating, left/right 16, bottom 22, height 68, radius 26, glass; 5 slots: Home · Library · **voice** (centre, raised) · Claims · Profile. Shown on 02 and 03; detail screens use a back button instead. |
| **Toggle** | aqua track when on (Shop Shield covers, trip cover). |
| **Countdown** | "Price locked 30:00" pill with lock icon. |
| **Labels** | "sample", "Sample estimate", "simulated", "Concept", "Super-app integration (concept)" as small chips. |
| **3D assets** | \`bike, boxes, chat, claim, family, phone, plane, shield, shop, upi, voice\` in \`design/assets/3d/\` (transparent PNG, 512px wide). Copy into \`public/3d/\`. |
| **Icons** | outline icons, 24×24 viewBox, stroke 2, round caps (paths in \`design/source/build.py\` dict \`P\`); \`lucide-react\` equivalents are fine. |

## 5. Motion (suggested, keep subtle)
Framer Motion: cards fade/slide up 8–12px on mount (stagger 40ms), score rings animate stroke from 0, stacked payout bar grows in, voice orb pulses while listening, countdown ticks. Respect \`prefers-reduced-motion\`.

## 6. Tailwind mapping (suggested)
\`\`\`ts
// tailwind.config.ts (excerpt)
theme: { extend: {
  colors: {
    navy: { 950:'#05081A', 900:'#080D24', 850:'#0C1230', 800:'#111A42', 700:'#1A2660' },
    indigo: { DEFAULT:'#4B5BFF', 600:'#3B49E6', 400:'#7C88FF', ink:'#3340C9', soft:'#EEF0FF' },
    aqua: { DEFAULT:'#43E3D0', 600:'#12B5A3', light:'#7DF0E1' },
    ink: { DEFAULT:'#0B1130', 2:'#3A4368' }, muted:'#6B7394', line:'#E6E9F5', paper:'#F4F6FC',
    ok:'#16B37E', warn:'#F5A524', danger:'#E5484D',
    ben: { bg:'#E2F7EF', fg:'#0B7A55', bd:'#C6EEDD' },
    flag:{ bg:'#FFECEE', fg:'#C2323A', bd:'#FFD3D6' },
    fine:{ bg:'#F1F2F7', fg:'#5B6386', bd:'#E1E4EF' },
  },
  borderRadius: { btn:'18px', card:'24px', tab:'26px', icon:'14px' },
  fontFamily: { sans:['var(--font-manrope)','var(--font-deva)','var(--font-telugu)','sans-serif'] },
}}
\`\`\`

## 7. Screen → module → route map

| # | Mockup (\`design/screens/\`) | Theme | Module | Suggested route | Notes |
|---|---|---|---|---|---|
| 01 | \`01_superapp_home.png\` | dark | M9 Super-app concept | \`/superapp\` | "Sample super-app", "Super-app integration (concept)"; Insuro tile with cover-gap nudge; demo entry point |
| 02 | \`02_home_dashboard.png\` | dark | M4 My Policies / home, M10 | \`/\` or \`/home\` | Protection score 68, gaps, renewal, live claim CLM-2048, tab bar |
| 03 | \`03_policy_library.png\` | dark | M1 Policy Library | \`/library\` | **Fix: Family Floater Care ₹10L → ₹5L**; "Add PDF / URL" |
| 04 | \`04_xray_summary.png\` | light | M2 X-ray summary | \`/policy/[id]\` | Score 79, 14 benefits / 5 red flags / 6 fine print |
| 05 | \`05_xray_clause_detail.png\` | light | M2 clause detail | \`/policy/[id]/clause/[clauseId]\` | EN/HI/TE toggle; fix spacing (R3) |
| 06 | \`06_real_cover_value.png\` | dark | M2 Real Cover Value | \`/policy/[id]/value\` | ₹5,00,000 → ₹2,61,500 knee surgery (sample) |
| 07 | \`07_compare.png\` | light | M2 Compare | \`/compare?ids=…\` | fix spacing (R3) |
| 08 | \`08_voice_quote_hindi.png\` | dark | M3 Voice quote | \`/quote\` | locked price 30:00, "No calls" |
| 09 | \`09_upi_success_trip_cover.png\` | light | M3 Moment-of-need | \`/pay/success\` | "Paid via UPI · simulated" |
| 10 | \`10_claim_helper.png\` | light | M5 Claim Helper | \`/claims/new\`, \`/claims/[id]\` | partly covered, est. ₹32,000 |
| 11 | \`11_document_checker_tracker.png\` | light | M5 Document checker + tracker | \`/claims/[id]/documents\` | CLM-2048, 2/5 |
| 12 | \`12_claim_advocate.png\` | light | M6 Claim Advocate | \`/claims/[id]/advocate\` | **show rebuttal text (R4)** |
| 13 | \`13_advocate_letter_draft.png\` | light | M6 Letter draft | \`/claims/[id]/advocate/letter\` | escalation timeline; "You review and send" |
| 14 | \`14_autopay_renewal_recheck.png\` | light | M7 AutoPay renewals | \`/renewals\` | simulated mandate; red-flag re-check |
| 15 | \`15_shop_shield.png\` | light | M8 Shop Shield | \`/merchant/shop-shield\` | fix spacing (R3); Telugu Soundbox line |
| 16 | \`16_family_health_tier2.png\` | light | M3 Family health Tier 2 | \`/family\` | Warangal sample hospitals |
| – | \`overview_board.png\` | – | all | – | gallery of all 16 |
| – | \`hero_3phones.png\` | – | – | – | marketing hero |

Screens not in the mockups but required by the spec: upload + consent sheet, "Add PDF / URL" ingestion progress, Ask Insuro voice sheet, profile / delete-my-data, \`/admin\` demo controls, checkout trip-cover toggle (₹49). Design them with the same components.
