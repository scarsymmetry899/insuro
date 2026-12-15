export interface RegulationEntry {
  id: string;
  authority: string;
  title: string;
  reference: string;
  excerpt: string;
  source_url: string;
}

// TODO: Confirm exact circular clause numbers against latest IRDAI master circular PDF.
export const IRDAI_REGULATIONS: RegulationEntry[] = [
  {
    id: "reg-irdai-pos",
    authority: "IRDAI",
    title: "IRDAI (Protection of Policyholders' Interests) Regulations, 2024",
    reference: "Notification F. No. IRDAI/Reg/2024 (TODO: exact clause)",
    excerpt:
      "Insurers must settle or reject a claim with clear, specific, written grounds citing exact policy terms, within defined turnaround timelines; day-care procedures listed in the policy cannot be rejected solely for <24h stay.",
    source_url: "https://irdai.gov.in/regulations",
  },
  {
    id: "reg-irdai-moratorium",
    authority: "IRDAI",
    title: "IRDAI Master Circular on Health Insurance Business, 2024",
    reference: "IRDAI/HLT/CIR/2024 (TODO: exact circular number)",
    excerpt:
      "Continuous renewal without break preserves waiting period credits; after the moratorium period (60 continuous months), no claim can be contested except for proven fraud or permanent exclusions.",
    source_url: "https://irdai.gov.in/circulars",
  },
  {
    id: "reg-ombudsman",
    authority: "Council for Insurance Ombudsmen",
    title: "Insurance Ombudsman Rules, 2017 (as amended)",
    reference: "CIO / Bima Bharosa Escalation",
    excerpt:
      "If an insurer's Grievance Redressal Officer does not resolve a complaint within 15–30 days, the policyholder may approach IRDAI Bima Bharosa or the Insurance Ombudsman free of cost.",
    source_url: "https://www.cioins.co.in/",
  },
];
