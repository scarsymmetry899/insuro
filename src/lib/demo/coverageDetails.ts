import type { DemoPolicy } from "./seedData";

export interface PolicyCoverageDetail {
  summary: string;
  sumInsuredOptions: string[];
  roomRentRule: string;
  waitingPeriod: string;
  copayRule: string;
  benefits: string[];
  exclusions: string[];
  finePrint: string[];
}

const CATEGORY_DEFAULTS: Record<DemoPolicy["category"], PolicyCoverageDetail> = {
  health: {
    summary:
      "Covers in-patient hospitalisation (24h+), day-care procedures, pre/post hospitalisation, and ambulance charges across network hospitals.",
    sumInsuredOptions: ["₹3L", "₹5L", "₹10L", "₹15L", "₹25L"],
    roomRentRule: "Single Private AC Room or as per plan tier (check 1% cap on base plans)",
    waitingPeriod: "30 days initial · 24 months specific diseases · 24–36 months PED",
    copayRule: "0% for <60 yrs; 10–30% on senior-specific plans",
    benefits: [
      "In-patient hospitalisation (room, ICU, surgeon, OT, diagnostics)",
      "500+ day-care procedures (cataract, dialysis, chemotherapy)",
      "Pre-hospitalisation (30–60 days) & post-hospitalisation (60–180 days)",
      "AYUSH treatment & modern robotic/laser procedures",
      "Annual preventive health check-up & no-claim bonus",
    ],
    exclusions: [
      "Non-medical consumables (gloves, syringes, admission kits) unless rider opted",
      "Cosmetic, dental (non-accident), and experimental treatments",
      "Pre-existing illnesses during the initial waiting period",
    ],
    finePrint: [
      "30-day free-look cancellation from policy receipt",
      "Cashless pre-auth 48h prior for planned admissions",
      "IRDAI portability allowed at renewal without losing waiting-period credit",
    ],
  },
  motor: {
    summary:
      "Covers own damage from accidents, fire, theft, natural calamities, plus mandatory third-party injury/property liability.",
    sumInsuredOptions: ["IDV ₹1L", "IDV ₹5L", "IDV ₹10L", "IDV ₹15L"],
    roomRentRule: "N/A (Garage cashless repair up to Insured Declared Value)",
    waitingPeriod: "Zero waiting period from policy start date",
    copayRule: "Compulsory deductible ₹100 (2W) / ₹1,000–₹2,000 (Car)",
    benefits: [
      "Accidental collision, fire, explosion & self-ignition damage",
      "Theft, burglary, riots, strikes & natural disasters (flood/cyclone)",
      "Unlimited third-party bodily injury & ₹7.5L property damage cover",
      "₹15L Compulsory Personal Accident cover for owner-driver",
    ],
    exclusions: [
      "Standard depreciation on plastic/rubber/glass (unless Zero-Dep add-on)",
      "Driving without valid licence or under influence of alcohol/drugs",
      "Electrical/mechanical breakdown & consequential engine hydrostatic lock",
    ],
    finePrint: [
      "NCB (20%–50%) is lost on any own-damage claim unless NCB Protect opted",
      "Report theft to police (FIR) and insurer within 24–48 hours",
      "24x7 roadside assistance & towing up to 50–100 km on add-on",
    ],
  },
  life: {
    summary:
      "Pure financial protection paying a lump-sum or monthly income to nominees on death or terminal illness diagnosis.",
    sumInsuredOptions: ["₹50L", "₹1Cr", "₹2Cr", "₹5Cr"],
    roomRentRule: "N/A (100% lump-sum / staggered payout to nominee)",
    waitingPeriod: "12 months suicide exclusion clause (80% premiums returned)",
    copayRule: "0% co-pay; 100% Sum Assured paid on valid claim",
    benefits: [
      "100% lump-sum death benefit paid to nominated family members",
      "Accelerated terminal illness payout on certified diagnosis",
      "Optional accidental death & critical illness rider payouts",
      "Tax-exempt payout under Sec 10(10D) & premium deduction u/s 80C",
    ],
    exclusions: [
      "Suicide within 12 months of policy inception or revival",
      "Non-disclosure of smoking, pre-existing illness, or hazardous occupation",
      "Participation in illegal acts or self-inflicted injuries",
    ],
    finePrint: [
      "Section 45: No policy can be questioned after 3 continuous years",
      "30-day grace period for annual/monthly premium payments",
      "Married Women's Property (MWP) Act endorsement available",
    ],
  },
  travel: {
    summary:
      "Protects domestic & international trips against flight delays, cancellations, emergency medical bills, and lost baggage.",
    sumInsuredOptions: ["₹2L", "₹5L", "$50,000", "$100,000"],
    roomRentRule: "Emergency hospitalisation covered up to medical sub-limit",
    waitingPeriod: "Zero waiting period once trip commences",
    copayRule: "$50–$100 deductible per claim on international plans",
    benefits: [
      "Emergency medical & dental hospitalisation + medical evacuation",
      "Trip delay (>3h/6h) & trip cancellation reimbursement",
      "Checked-in baggage loss/delay & passport loss assistance",
      "Personal liability & hijack distress allowance",
    ],
    exclusions: [
      "Pre-existing medical conditions (except life-threatening stabilisation)",
      "Adventure sports unless specifically endorsed",
      "Travelling against medical advice or without valid visa/tickets",
    ],
    finePrint: [
      "Parametric delay triggers auto-payout when carrier delay exceeds threshold",
      "24x7 global assistance helpline must be notified before hospital admission",
      "Property Irregularity Report (PIR) required from airline for lost bags",
    ],
  },
  accident: {
    summary:
      "Pays lump-sum compensation for accidental death, permanent total/partial disability, and weekly temporary disability income.",
    sumInsuredOptions: ["₹10L", "₹25L", "₹50L", "₹1Cr"],
    roomRentRule: "Optional accidental hospitalisation & fracture benefit",
    waitingPeriod: "Zero waiting period from day 1",
    copayRule: "0% co-pay on lump-sum disability payouts",
    benefits: [
      "100% Sum Insured on accidental death or permanent total disability",
      "Percentage payout table for permanent partial disability (limbs/eyes)",
      "Weekly income benefit (up to 100 weeks) during temporary total disability",
      "Children's education grant & ambulance/repatriation cover",
    ],
    exclusions: [
      "Natural illness, disease, or suicide/self-injury",
      "Intoxication, war, nuclear risks, or professional extreme sports",
      "Injury while violating traffic laws (no helmet/seatbelt)",
    ],
    finePrint: [
      "Claim intimation required within 7–30 days of accident",
      "Worldwide 24x7 coverage regardless of occupation class (unless excluded)",
      "Cumulative bonus increases Sum Insured by 5–10% per claim-free year",
    ],
  },
  home: {
    summary:
      "IRDAI-aligned protection for home structure and household contents against fire, flood, earthquake, and burglary.",
    sumInsuredOptions: ["₹10L", "₹20L", "₹50L", "₹1Cr"],
    roomRentRule: "Covers alternate rent accommodation if home becomes uninhabitable",
    waitingPeriod: "Zero waiting period for fire/STFI; 7 days for burglary (if applicable)",
    copayRule: "Standard excess ₹2,500–₹5,000 per claim",
    benefits: [
      "Building structure cover against fire, lightning, flood, storm & earthquake",
      "Household appliances, furniture & valuables against burglary/theft",
      "Zero underinsurance penalty under Bharat Griha Raksha terms",
      "Loss of rent / alternate accommodation expenses",
    ],
    exclusions: [
      "Normal wear and tear, seepage without storm damage, or wilful neglect",
      "Unoccupied home beyond 30 consecutive days without intimation",
      "Cash/bullion above specified sub-limits unless locked in safe",
    ],
    finePrint: [
      "Long-term 3–10 year policies include automatic 10%/yr sum-insured escalation",
      "Fire brigade / police FIR required for fire or theft claims",
      "Reinstatement value basis replaces damaged items without depreciation",
    ],
  },
  shop: {
    summary:
      "Protects retail shops, kirana stores, and SMEs against fire, stock damage, burglary, UPI fraud, and cash-in-counter.",
    sumInsuredOptions: ["₹3L", "₹5L", "₹10L", "₹25L"],
    roomRentRule: "N/A (Covers stock, interiors, electronics & business interruption)",
    waitingPeriod: "Zero waiting period for fire/burglary from inception",
    copayRule: "5% or ₹5,000 minimum excess per claim",
    benefits: [
      "Fire, short-circuit, flood & storm cover for shop stock & fixtures",
      "Burglary & housebreaking cover for inventory & POS/Soundbox hardware",
      "Cash in counter / cash in transit & UPI QR fraud protection",
      "Optional employee PA & public liability cover",
    ],
    exclusions: [
      "Theft without forcible entry (shoplifting/employee dishonesty unless rider)",
      "Perishable spoilage without power-failure endorsement",
      "Unverified stock without purchase invoices or GST/ledger records",
    ],
    finePrint: [
      "Daily/monthly micro-settlement deduction available for merchant accounts",
      "Notify insurer within 24 hours + file FIR for burglary or cyber fraud",
      "Underinsurance clause applies if declared stock < actual stock value",
    ],
  },
  cyber: {
    summary:
      "Covers financial loss from UPI phishing, unauthorised card/wallet transactions, identity theft, and cyber extortion.",
    sumInsuredOptions: ["₹50,000", "₹1L", "₹5L", "₹10L"],
    roomRentRule: "N/A (Direct reimbursement + legal/IT restoration costs)",
    waitingPeriod: "Zero waiting period; 24–72h reporting window",
    copayRule: "5%–10% or ₹1,000 deductible per incident",
    benefits: [
      "Unauthorised UPI, net-banking & debit/credit card fraud reimbursement",
      "Phishing, spoofing & SIM-swap financial loss cover",
      "Identity theft legal defence & credit-bureau restoration",
      "Malware/ransomware data recovery & cyber-stalking counselling",
    ],
    exclusions: [
      "Voluntarily sharing OTP/PIN without coercion (check social-engineering tier)",
      "Crypto/NFT wallet losses & commercial business server breaches",
      "Incidents reported after 72 hours or without cyber-crime complaint",
    ],
    finePrint: [
      "Must report to bank + 1930 National Cyber Crime Helpline within 24–72h",
      "Copy of bank dispute acknowledgement & cyber complaint required",
      "Covers personal devices & family members if family tier selected",
    ],
  },
};

export function getPolicyCoverageDetails(policy: DemoPolicy): PolicyCoverageDetail {
  const base = CATEGORY_DEFAULTS[policy.category];

  if (policy.clauses && policy.clauses.length > 0) {
    const benefits = policy.clauses
      .filter((c) => c.type === "benefit")
      .map((c) => `${c.title}: ${c.explain_en}`);
    const exclusions = policy.clauses
      .filter((c) => c.type === "red_flag")
      .map((c) => `${c.title} (Cl. ${c.clause_no}, p.${c.page}): ${c.explain_en}`);
    const finePrint = policy.clauses
      .filter((c) => c.type === "fine_print")
      .map((c) => `${c.title} (Cl. ${c.clause_no}, p.${c.page}): ${c.explain_en}`);

    return {
      summary: `${policy.verdict}. Decoded from ${policy.page_count} pages (${policy.clause_count} clauses) of ${policy.insurer}.`,
      sumInsuredOptions: base.sumInsuredOptions,
      roomRentRule:
        policy.clauses.find((c) => c.group_name === "room_rent")?.explain_en ??
        base.roomRentRule,
      waitingPeriod:
        policy.clauses.find((c) => c.group_name === "waiting_period")?.explain_en ??
        base.waitingPeriod,
      copayRule:
        policy.clauses.find((c) => c.group_name === "copay")?.explain_en ??
        base.copayRule,
      benefits: benefits.length > 0 ? benefits : base.benefits,
      exclusions: exclusions.length > 0 ? exclusions : base.exclusions,
      finePrint: finePrint.length > 0 ? finePrint : base.finePrint,
    };
  }

  return {
    ...base,
    summary: `${policy.verdict}. ${base.summary}`,
  };
}
