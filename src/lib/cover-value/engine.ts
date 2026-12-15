import type { DemoPolicy } from "@/lib/demo/seedData";

export type ScenarioKey = "knee" | "cataract" | "dengue" | "heart";

export interface ScenarioSpec {
  key: ScenarioKey;
  label: string;
  defaultBill: number;
  defaultRoomRate: number;
  isDayCare?: boolean;
}

export const SCENARIOS: Record<ScenarioKey, ScenarioSpec> = {
  knee: {
    key: "knee",
    label: "Knee replacement",
    defaultBill: 420000,
    defaultRoomRate: 8000,
  },
  cataract: {
    key: "cataract",
    label: "Cataract surgery",
    defaultBill: 48000,
    defaultRoomRate: 5000,
    isDayCare: true,
  },
  dengue: {
    key: "dengue",
    label: "Dengue hospitalisation",
    defaultBill: 95000,
    defaultRoomRate: 7000,
  },
  heart: {
    key: "heart",
    label: "Heart angioplasty",
    defaultBill: 380000,
    defaultRoomRate: 9000,
  },
};

export interface DeductionStep {
  label: string;
  amount: number;
  clause_no: string | null;
  page: number | null;
}

export interface CoverValueResult {
  billAmount: number;
  effectivePayout: number;
  userMayPay: number;
  paidPct: number;
  deductions: DeductionStep[];
}

export function computeRealCoverValue(
  policy: DemoPolicy,
  scenarioKey: ScenarioKey,
  billAmount: number,
  roomRate: number,
  patientAge = 35
): CoverValueResult {
  const sumInsured = policy.default_sum_insured || 500000;
  const deductions: DeductionStep[] = [];
  let running = Math.max(0, billAmount);

  const roomClause = policy.clauses.find((c) => c.group_name === "room_rent");
  const subLimitClause = policy.clauses.find((c) => c.group_name === "sub_limit");
  const consumablesClause = policy.clauses.find((c) => c.group_name === "consumables");
  const copayClause = policy.clauses.find((c) => c.group_name === "copay");

  // 1. Room-rent proportionate deduction
  const roomPct =
    typeof roomClause?.params?.room_rent_pct === "number"
      ? roomClause.params.room_rent_pct
      : policy.id === "optima-secure-5l"
        ? 100
        : 1;
  const hasProportionate =
    roomClause?.params?.proportionate === true ||
    (roomPct < 100 && policy.id !== "optima-secure-5l");

  const roomCap = (sumInsured * roomPct) / 100;
  if (!SCENARIOS[scenarioKey].isDayCare && hasProportionate && roomRate > roomCap && roomCap > 0) {
    // Associated charges are ~84% of bill (excluding pharmacy/implants)
    const propCut = Math.round(running * (1 - roomCap / roomRate) * 0.84);
    if (propCut > 0) {
      running = Math.max(0, running - propCut);
      deductions.push({
        label: `Room-rent proportionate cut (cap ${Math.round(roomCap).toLocaleString("en-IN")}/day)`,
        amount: propCut,
        clause_no: roomClause?.clause_no ?? "3.1",
        page: roomClause?.page ?? 8,
      });
    }
  }

  // 2. Disease-wise sub-limit (cataract)
  if (scenarioKey === "cataract") {
    const cap =
      typeof subLimitClause?.params?.cataract_limit === "number"
        ? subLimitClause.params.cataract_limit
        : policy.id === "optima-secure-5l"
          ? sumInsured
          : 32000;
    if (running > cap) {
      const cut = running - cap;
      running = cap;
      deductions.push({
        label: `Cataract sub-limit (₹${cap.toLocaleString("en-IN")} cap)`,
        amount: cut,
        clause_no: subLimitClause?.clause_no ?? "4.2",
        page: subLimitClause?.page ?? 13,
      });
    }
  }

  // 3. Non-payable consumables
  const consPct =
    typeof consumablesClause?.params?.consumables_excluded_pct === "number"
      ? consumablesClause.params.consumables_excluded_pct
      : policy.id === "optima-secure-5l"
        ? 0
        : 6;
  if (consPct > 0) {
    const consCut = Math.round((billAmount * consPct) / 100);
    const applied = Math.min(running, consCut);
    if (applied > 0) {
      running -= applied;
      deductions.push({
        label: `Non-payable consumables (${consPct}%)`,
        amount: applied,
        clause_no: consumablesClause?.clause_no ?? "5.4",
        page: consumablesClause?.page ?? 18,
      });
    }
  }

  // 4. Co-pay
  const copayPct =
    typeof copayClause?.params?.copay_pct === "number" ? copayClause.params.copay_pct : 0;
  const minAge =
    typeof copayClause?.params?.min_age === "number" ? copayClause.params.min_age : 61;
  if (copayPct > 0 && patientAge >= minAge) {
    const copayCut = Math.round((running * copayPct) / 100);
    if (copayCut > 0) {
      running -= copayCut;
      deductions.push({
        label: `${copayPct}% senior co-pay (age ${minAge}+)`,
        amount: copayCut,
        clause_no: copayClause?.clause_no ?? "6.1",
        page: copayClause?.page ?? 21,
      });
    }
  }

  // 5. Sum-insured cap
  if (running > sumInsured) {
    const capCut = running - sumInsured;
    running = sumInsured;
    deductions.push({
      label: "Sum insured ceiling",
      amount: capCut,
      clause_no: "1.1",
      page: 2,
    });
  }

  const effectivePayout = Math.max(0, Math.round(running));
  const userMayPay = Math.max(0, Math.round(billAmount - effectivePayout));
  const paidPct = Math.round((effectivePayout / Math.max(1, billAmount)) * 100);

  return {
    billAmount,
    effectivePayout,
    userMayPay,
    paidPct,
    deductions,
  };
}
