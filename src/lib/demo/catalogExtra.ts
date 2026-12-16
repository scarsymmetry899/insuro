import type { DemoPolicy } from "./seedData";

type Cat = DemoPolicy["category"];

function makePolicy(
  id: string,
  name: string,
  display_name: string,
  insurer: string,
  category: Cat,
  sub_category: string,
  uin: string,
  default_sum_insured: number,
  premium_from: number,
  source_url: string,
  insuro_score: number,
  verdict: string,
  benefit_count: number,
  red_flag_count: number,
  fine_print_count: number,
  icon_3d: string
): DemoPolicy {
  return {
    id,
    name,
    display_name,
    insurer,
    category,
    sub_category,
    uin,
    default_sum_insured,
    premium_from,
    source_url,
    fetched_at: "2026-12-01",
    version: "2024",
    page_count: 24,
    clause_count: benefit_count + red_flag_count + fine_print_count,
    insuro_score,
    verdict,
    benefit_count,
    red_flag_count,
    fine_print_count,
    is_demo_fictional: false,
    icon_3d,
    clauses: [],
  };
}

export const MORE_CATALOG: DemoPolicy[] = [
  // Health (+20)
  makePolicy("new-india-mediclaim", "New India Mediclaim Policy", "New India Mediclaim", "New India Assurance", "health", "individual", "NIAHLIP21001V032021", 500000, 11900, "https://www.newindia.co.in/portal/health", 73, "PSU trust, 1% room-rent cap", 11, 5, 6, "/3d/shield.png"),
  makePolicy("new-india-floater", "New India Floater Mediclaim", "New India Floater", "New India Assurance", "health", "family_floater", "NIAHLIP21002V032021", 500000, 13400, "https://www.newindia.co.in/portal/health", 75, "Wide PSU hospital network", 12, 4, 6, "/3d/family.png"),
  makePolicy("oriental-happy-family", "Happy Family Floater", "Happy Family Floater", "Oriental Insurance", "health", "family_floater", "OICHLIP21055V042021", 500000, 12800, "https://orientalinsurance.org.in/", 74, "Silver/Gold/Diamond tiers, 10% co-pay", 12, 5, 5, "/3d/family.png"),
  makePolicy("united-india-family", "Family Medicare Policy", "UIIC Family Medicare", "United India Insurance", "health", "family_floater", "UIICLIP22014V032122", 500000, 12500, "https://uiic.co.in/", 72, "PSU cover, check room limits", 11, 5, 5, "/3d/family.png"),
  makePolicy("national-parivar", "National Parivar Mediclaim", "National Parivar", "National Insurance", "health", "family_floater", "NICHLIP21023V022021", 500000, 12700, "https://nationalinsurance.nic.co.in/", 74, "Covers maternity on higher SI", 12, 4, 6, "/3d/family.png"),
  makePolicy("abhi-activ-one", "Activ One Max", "ABHI Activ One Max", "Aditya Birla Health", "health", "family_floater", "ABHHLIP24012V012324", 500000, 15400, "https://www.adityabirlahealth.com/", 86, "100% health returns + no room cap", 17, 2, 6, "/3d/shield.png"),
  makePolicy("manipalcigna-prohealth", "ProHealth Prime Advantage", "ManipalCigna Prime", "ManipalCigna Health", "health", "family_floater", "MCIHLIP23088V022223", 500000, 14900, "https://www.manipalcigna.com/", 82, "Switch-off option + unlimited restore", 15, 3, 6, "/3d/shield.png"),
  makePolicy("bajaj-my-health-care", "My Health Care Plan", "Bajaj My Health Care", "Bajaj Allianz General", "health", "family_floater", "BAJHLIP23102V012223", 500000, 14600, "https://www.bajajallianz.com/health-insurance.html", 80, "Zone-based pricing, 100% restore", 14, 4, 5, "/3d/family.png"),
  makePolicy("tata-medicare-premier", "MediCare Premier", "Tata MediCare Premier", "Tata AIG General", "health", "family_floater", "TATHLIP22110V022122", 500000, 15900, "https://www.tataaig.com/health-insurance", 85, "Consumables + global emergency cover", 16, 2, 6, "/3d/shield.png"),
  makePolicy("sbi-arogya-supreme", "Arogya Supreme", "SBI Arogya Supreme", "SBI General Insurance", "health", "family_floater", "SBIHLIP22044V012122", 500000, 13800, "https://www.sbigeneral.in/health-insurance", 79, "20+ sum insured options, no cap on Pro", 13, 4, 5, "/3d/family.png"),
  makePolicy("future-varishtha", "Varishtha Bima Senior", "Future Senior Health", "Future Generali", "health", "senior_citizen", "FGHHLIP21088V022021", 500000, 22400, "https://general.futuregenerali.in/", 66, "Senior plan, 20% co-pay applies", 9, 7, 5, "/3d/boxes.png"),
  makePolicy("reliance-health-infinity", "Health Infinity", "Reliance Health Infinity", "Reliance General", "health", "family_floater", "RELHLIP23019V012223", 500000, 13600, "https://www.reliancegeneral.co.in/", 78, "MoreCover & MoreGlobal options", 14, 4, 5, "/3d/shield.png"),
  makePolicy("chola-flexi-health", "Flexi Health Supreme", "Chola Flexi Health", "Cholamandalam MS", "health", "family_floater", "CHOHLIP22077V012122", 500000, 13200, "https://www.cholainsurance.com/", 76, "Modular add-ons, 2yr specific wait", 13, 4, 5, "/3d/family.png"),
  makePolicy("kotak-health-premier", "Kotak Health Premier", "Kotak Health Premier", "Zurich Kotak General", "health", "family_floater", "KOTHLIP21099V022021", 500000, 14100, "https://www.zurichkotak.com/", 80, "Cumulative bonus up to 100%", 14, 3, 6, "/3d/shield.png"),
  makePolicy("royal-lifeline", "Lifeline Supreme", "Royal Sundaram Lifeline", "Royal Sundaram", "health", "family_floater", "ROSHLIP22031V032122", 500000, 14500, "https://www.royalsundaram.in/", 81, "100% reload + international treatment", 15, 3, 5, "/3d/shield.png"),
  makePolicy("digit-health-care-plus", "Health Care Plus", "Go Digit Health Plus", "Go Digit General", "health", "family_floater", "GODHLIP22015V022122", 500000, 13500, "https://www.godigit.com/health-insurance", 82, "Zero room cap, psychiatric cover", 14, 3, 5, "/3d/shield.png"),
  makePolicy("acko-platinum-health", "Platinum Health Plan", "Acko Platinum Health", "Acko General Insurance", "health", "family_floater", "ACKHLIP23008V012223", 500000, 13100, "https://www.acko.com/health-insurance/", 84, "Zero waiting period option + 0% deduction", 15, 2, 5, "/3d/shield.png"),
  makePolicy("star-womens-care", "Women Care Insurance", "Star Women Care", "Star Health & Allied", "health", "individual", "SHAHLIP22140V012122", 500000, 12900, "https://www.starhealth.in/", 79, "Maternity + newborn + cancer lump sum", 14, 4, 5, "/3d/family.png"),
  makePolicy("care-heart", "Care Heart Insurance", "Care Heart Plan", "Care Health Insurance", "health", "critical_illness", "CHIHLIP21066V032021", 500000, 17800, "https://www.careinsurance.com/", 75, "For pre-existing cardiac patients", 11, 5, 5, "/3d/claim.png"),
  makePolicy("irdai-arogya-sanjeevani", "Arogya Sanjeevani Policy", "Arogya Sanjeevani", "IRDAI Standard Health", "health", "family_floater", "IRDAI-AS-STD", 500000, 9800, "https://irdai.gov.in/", 71, "Standard 5% co-pay + 2% room cap", 10, 5, 6, "/3d/boxes.png"),

  // Motor (+10)
  makePolicy("bajaj-car-driveassure", "Private Car + DriveAssure", "Bajaj Car Zero-Dep", "Bajaj Allianz General", "motor", "car_comprehensive", "IRDAN113RP0010V01", 650000, 11600, "https://www.bajajallianz.com/motor-insurance.html", 83, "Engine protector + 24x7 spot assist", 12, 3, 5, "/3d/bike.png"),
  makePolicy("tata-auto-secure", "Auto Secure Private Car", "Tata AIG Car Secure", "Tata AIG General", "motor", "car_comprehensive", "IRDAN108RP0002V01", 700000, 12100, "https://www.tataaig.com/motor-insurance", 85, "Return to invoice + consumables", 13, 2, 5, "/3d/bike.png"),
  makePolicy("icici-car-package", "Private Car Package Policy", "ICICI Lombard Car", "ICICI Lombard", "motor", "car_comprehensive", "IRDAN115RP0017V01", 650000, 11400, "https://www.icicilombard.com/motor-insurance", 82, "InstaSpect video claim + roadside", 12, 3, 5, "/3d/bike.png"),
  makePolicy("digit-car-own-damage", "Digit Private Car Package", "Go Digit Car Cover", "Go Digit General", "motor", "car_comprehensive", "IRDAN158RP0004V01", 600000, 10800, "https://www.godigit.com/motor-insurance", 84, "Pay-as-you-drive + zero dep", 12, 2, 5, "/3d/bike.png"),
  makePolicy("sbi-motor-two-wheeler", "Two-Wheeler Package", "SBI Bike Package", "SBI General Insurance", "motor", "two_wheeler", "IRDAN144RP0003V01", 110000, 1390, "https://www.sbigeneral.in/motor-insurance", 77, "Covers theft + fire + own damage", 9, 3, 4, "/3d/bike.png"),
  makePolicy("new-india-motor-car", "Private Car Enhancement", "New India Car Cover", "New India Assurance", "motor", "car_comprehensive", "IRDAN190RP0001V01", 600000, 10500, "https://www.newindia.co.in/", 78, "Wide PSU cashless garage network", 10, 3, 5, "/3d/bike.png"),
  makePolicy("reliance-car-secure", "Reliance Car Package", "Reliance Car Secure", "Reliance General", "motor", "car_comprehensive", "IRDAN103RP0006V01", 650000, 11100, "https://www.reliancegeneral.co.in/", 79, "Pay-as-you-drive + key protect", 11, 3, 4, "/3d/bike.png"),
  makePolicy("acko-bike-shield", "Acko Two-Wheeler Cover", "Acko Bike Shield", "Acko General Insurance", "motor", "two_wheeler", "IRDAN157RP0002V01", 100000, 1199, "https://www.acko.com/bike-insurance/", 82, "Instant digital policy + zero paperwork", 9, 2, 4, "/3d/bike.png"),
  makePolicy("royal-car-shield", "Car Shield Comprehensive", "Royal Sundaram Car", "Royal Sundaram", "motor", "car_comprehensive", "IRDAN102RP0008V01", 650000, 11500, "https://www.royalsundaram.in/", 80, "Windshield glass waiver + NCB protect", 11, 3, 5, "/3d/bike.png"),
  makePolicy("chola-bike-package", "Two-Wheeler Comprehensive", "Chola Bike Cover", "Cholamandalam MS", "motor", "two_wheeler", "IRDAN123RP0005V01", 95000, 1350, "https://www.cholainsurance.com/", 76, "Standard IDV + PA owner-driver", 8, 3, 4, "/3d/bike.png"),

  // Life (+8)
  makePolicy("icici-ipru-iprotect", "iProtect Smart Term", "ICICI iProtect Smart", "ICICI Prudential Life", "life", "term", "105N151V07", 10000000, 10800, "https://www.iciciprulife.com/", 90, "34 critical illnesses + terminal cover", 14, 2, 6, "/3d/claim.png"),
  makePolicy("sbi-eshield-next", "eShield Next", "SBI Life eShield Next", "SBI Life Insurance", "life", "term", "111N132V02", 10000000, 10200, "https://www.sbilife.co.in/", 88, "Future-proof life stage cover increase", 12, 2, 6, "/3d/claim.png"),
  makePolicy("max-smart-secure-plus", "Smart Secure Plus", "Max Life Smart Secure", "Max Life Insurance", "life", "term", "104N118V04", 10000000, 9900, "https://www.maxlifeinsurance.com/", 91, "High CSR + special exit value option", 14, 2, 6, "/3d/claim.png"),
  makePolicy("tata-aia-sampoorna", "Sampoorna Raksha Supreme", "Tata AIA Sampoorna", "Tata AIA Life", "life", "term", "110N160V03", 10000000, 10600, "https://www.tataaia.com/", 89, "100% terminal payout + Payor benefit", 13, 2, 6, "/3d/claim.png"),
  makePolicy("bajaj-etouch", "eTouch Online Term", "Bajaj Life eTouch", "Bajaj Allianz Life", "life", "term", "116N172V02", 10000000, 9400, "https://www.bajajallianzlife.com/", 86, "Premium holiday + accidental rider", 12, 2, 5, "/3d/claim.png"),
  makePolicy("pnb-mera-term", "Mera Term Plan Plus", "PNB MetLife Term", "PNB MetLife", "life", "term", "117N126V02", 10000000, 9700, "https://www.pnbmetlife.com/", 84, "Spouse cover + flexible payout", 11, 2, 5, "/3d/claim.png"),
  makePolicy("kotak-eterm", "e-Term Plan", "Kotak e-Term", "Kotak Mahindra Life", "life", "term", "107N104V03", 10000000, 9300, "https://www.kotaklife.com/", 85, "Step-up option + waiver of premium", 11, 2, 5, "/3d/claim.png"),
  makePolicy("irdai-saral-jeevan", "Saral Jeevan Bima", "Saral Jeevan Bima", "IRDAI Standard Term", "life", "term", "IRDAI-SJB-STD", 2500000, 4800, "https://irdai.gov.in/", 83, "Standardised pure term, 45d waiting", 8, 2, 5, "/3d/claim.png"),

  // Travel (+5)
  makePolicy("sbi-travel-shield", "Travel Insurance (Overseas)", "SBI Overseas Travel", "SBI General Insurance", "travel", "international", "SBITGIP21045V022021", 4000000, 760, "https://www.sbigeneral.in/travel-insurance", 79, "Medical + baggage + trip delay", 10, 3, 4, "/3d/plane.png"),
  makePolicy("reliance-travel-care", "Travel Care Policy", "Reliance Travel Care", "Reliance General", "travel", "international", "RELTGIP22019V022122", 4000000, 740, "https://www.reliancegeneral.co.in/", 78, "Schengen-compliant medical cover", 10, 3, 4, "/3d/plane.png"),
  makePolicy("niva-travel-assure", "TravelAssure International", "Niva Bupa TravelAssure", "Niva Bupa Health", "travel", "international", "NBHTGIP24011V012324", 4000000, 820, "https://www.nivabupa.com/", 83, "Flight delay + pre-existing emergency", 11, 2, 4, "/3d/plane.png"),
  makePolicy("digit-intl-travel", "Go Digit International Travel", "Go Digit Travel", "Go Digit General", "travel", "international", "GODTGIP23007V012223", 4000000, 710, "https://www.godigit.com/travel-insurance", 82, "Instant automated flight delay payout", 10, 2, 4, "/3d/plane.png"),
  makePolicy("acko-domestic-trip", "Domestic Air & Rail Trip", "Acko Domestic Trip", "Acko General Insurance", "travel", "domestic", "ACKTGIP22012V012122", 200000, 99, "https://www.acko.com/travel-insurance/", 84, "Parametric delay + missed connection", 8, 1, 3, "/3d/plane.png"),

  // Accident (+5)
  makePolicy("hdfc-pa-shield", "Personal Accident Insurance", "HDFC ERGO PA", "HDFC ERGO General", "accident", "personal_accident", "HDFPAIP22011V022122", 2500000, 1750, "https://www.hdfcergo.com/", 84, "Death + permanent disability + weekly pay", 10, 2, 4, "/3d/shield.png"),
  makePolicy("icici-pa-guard", "Personal Protect Policy", "ICICI Personal Protect", "ICICI Lombard", "accident", "personal_accident", "ICIPAIP22034V022122", 2500000, 1690, "https://www.icicilombard.com/", 83, "Accidental hospitalisation + EMI protect", 10, 2, 4, "/3d/shield.png"),
  makePolicy("bajaj-pa-guard", "Personal Guard", "Bajaj Personal Guard", "Bajaj Allianz General", "accident", "personal_accident", "BAJPAIP21088V032021", 2500000, 1620, "https://www.bajajallianz.com/", 82, "Child education + fracture cover", 9, 2, 4, "/3d/shield.png"),
  makePolicy("sbi-pa-cover", "Individual Personal Accident", "SBI PA Cover", "SBI General Insurance", "accident", "personal_accident", "SBIPAIP21044V022021", 2000000, 1450, "https://www.sbigeneral.in/", 80, "Worldwide 24x7 disability cover", 9, 2, 4, "/3d/shield.png"),
  makePolicy("irdai-pmsby", "Pradhan Mantri Suraksha Bima", "PMSBY ₹2L Accident", "Govt / IRDAI Standard", "accident", "personal_accident", "GOI-PMSBY-STD", 200000, 20, "https://jansuraksha.gov.in/", 88, "₹20/yr for ₹2L accidental death/PTD", 4, 1, 3, "/3d/shield.png"),

  // Home (+4)
  makePolicy("hdfc-home-shield", "Home Shield Insurance", "HDFC Home Shield", "HDFC ERGO General", "home", "home_building_contents", "HDFHMIP22019V022122", 2500000, 1450, "https://www.hdfcergo.com/", 85, "Structure + jewellery + electronics", 11, 2, 4, "/3d/boxes.png"),
  makePolicy("icici-bharat-griha", "ICICI Bharat Griha Raksha", "ICICI Griha Raksha", "ICICI Lombard", "home", "home_building_contents", "ICIHMIP22004V012122", 2000000, 1250, "https://www.icicilombard.com/", 86, "Standard IRDAI home + rent cover", 10, 1, 4, "/3d/boxes.png"),
  makePolicy("bajaj-my-home", "My Home Insurance", "Bajaj My Home", "Bajaj Allianz General", "home", "home_building_contents", "BAJHMIP22031V022122", 2500000, 1500, "https://www.bajajallianz.com/", 84, "All-risk portable electronics add-on", 10, 2, 4, "/3d/boxes.png"),
  makePolicy("tata-home-secure", "Tata AIG Griha Raksha", "Tata Griha Raksha", "Tata AIG General", "home", "home_building_contents", "TATHMIP22008V012122", 2000000, 1300, "https://www.tataaig.com/", 85, "Zero underinsurance + earthquake", 10, 1, 4, "/3d/boxes.png"),

  // Shop (+4)
  makePolicy("hdfc-my-business", "My:Business Shop Package", "HDFC Shop Package", "HDFC ERGO General", "shop", "sme_fire_stock", "HDFSMIP22014V022122", 500000, 349, "https://www.hdfcergo.com/", 83, "Fire + burglary + cash in counter", 11, 2, 4, "/3d/shop.png"),
  makePolicy("icici-laghu-udyam", "Bharat Laghu Udyam Suraksha", "ICICI Shop Suraksha", "ICICI Lombard", "shop", "sme_fire_stock", "ICISMIP22009V012122", 1000000, 499, "https://www.icicilombard.com/", 84, "Stock + fixtures + natural calamity", 11, 2, 4, "/3d/shop.png"),
  makePolicy("bajaj-shop-package", "Shopkeeper's Package", "Bajaj Shopkeeper", "Bajaj Allianz General", "shop", "sme_fire_stock", "BAJSMIP21055V022021", 500000, 399, "https://www.bajajallianz.com/", 81, "Electronic equipment + plate glass", 10, 3, 4, "/3d/shop.png"),
  makePolicy("sbi-sookshma-udyam", "SBI Bharat Sookshma Udyam", "SBI Shop Suraksha", "SBI General Insurance", "shop", "sme_fire_stock", "SBISMIP22003V012122", 500000, 329, "https://www.sbigeneral.in/", 82, "MSME fire & allied perils standard", 10, 2, 4, "/3d/shop.png"),

  // Cyber (+4)
  makePolicy("bajaj-individual-cyber", "Individual Cyber Safe", "Bajaj Cyber Safe", "Bajaj Allianz General", "cyber", "retail_cyber", "BAJCYIP21011V022021", 200000, 699, "https://www.bajajallianz.com/", 82, "UPI fraud + cyber extortion + legal", 9, 2, 3, "/3d/upi.png"),
  makePolicy("icici-retail-cyber", "Retail Cyber Liability", "ICICI Cyber Shield", "ICICI Lombard", "cyber", "retail_cyber", "ICICYIP22006V012122", 100000, 499, "https://www.icicilombard.com/", 80, "Phishing + unauthorised card/UPI", 8, 2, 3, "/3d/upi.png"),
  makePolicy("sbi-cyber-vault", "Cyber VaultEdge", "SBI Cyber VaultEdge", "SBI General Insurance", "cyber", "retail_cyber", "SBICYIP23002V012223", 100000, 450, "https://www.sbigeneral.in/", 79, "Social media spoofing + UPI cover", 8, 3, 3, "/3d/upi.png"),
  makePolicy("tata-cyber-safe", "Tata AIG CyberSafe", "Tata CyberSafe", "Tata AIG General", "cyber", "retail_cyber", "TATCYIP22005V012122", 200000, 649, "https://www.tataaig.com/", 81, "Malware data recovery + identity theft", 9, 2, 3, "/3d/upi.png"),
];
