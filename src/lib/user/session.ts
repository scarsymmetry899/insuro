import { DEMO_ROHAN } from "@/lib/demo/seedData";

export type PolicyCat =
  | "health"
  | "motor"
  | "life"
  | "travel"
  | "accident"
  | "home"
  | "shop"
  | "cyber";

export interface FamilyMember {
  id: string;
  name: string;
  relation: string;
  age: number;
  is_nominee?: boolean;
}

export interface UserSession {
  mode: "guest" | "user" | "demo";
  name: string;
  city: string;
  language: "en" | "hi" | "te";
  family: FamilyMember[];
  ownedCategories: PolicyCat[];
  uploadedPolicyIds: string[];
  createdAt: string;
}

const STORAGE_KEY = "insuro_user_session_v1";

export const DEFAULT_GUEST_SESSION: UserSession = {
  mode: "guest",
  name: "",
  city: "",
  language: "en",
  family: [],
  ownedCategories: [],
  uploadedPolicyIds: [],
  createdAt: "",
};

export function getDemoSession(): UserSession {
  return {
    mode: "demo",
    name: DEMO_ROHAN.name,
    city: DEMO_ROHAN.city,
    language: "en",
    family: DEMO_ROHAN.family,
    ownedCategories: ["health", "motor"],
    uploadedPolicyIds: ["family-floater-care", "two-wheeler-shield"],
    createdAt: new Date().toISOString(),
  };
}

export function loadUserSession(): UserSession {
  if (typeof window === "undefined") return DEFAULT_GUEST_SESSION;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_GUEST_SESSION;
    const parsed = JSON.parse(raw) as UserSession;
    if (!parsed || !parsed.mode) return DEFAULT_GUEST_SESSION;
    return parsed;
  } catch {
    return DEFAULT_GUEST_SESSION;
  }
}

export function saveUserSession(session: UserSession): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(session));
  } catch {
    // Ignore storage errors
  }
}

export function clearUserSession(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
    Object.keys(sessionStorage)
      .filter((k) => k.startsWith("insuro_"))
      .forEach((k) => sessionStorage.removeItem(k));
  } catch {
    // Ignore
  }
}

export function addUploadedPolicyToSession(policyId: string): void {
  const current = loadUserSession();
  if (current.mode === "guest") return;
  if (!current.uploadedPolicyIds.includes(policyId)) {
    saveUserSession({
      ...current,
      uploadedPolicyIds: [policyId, ...current.uploadedPolicyIds],
    });
  }
}

export function computeUserProtection(session: UserSession): {
  score: number;
  label: string;
  gaps: { id: string; title: string; detail: string; href: string; cta: string }[];
} {
  if (session.mode === "demo") {
    return {
      score: DEMO_ROHAN.protection_score,
      label: DEMO_ROHAN.protection_label,
      gaps: [
        {
          id: "gap-pa",
          title: "No accident cover",
          detail: "Zero disability protection",
          href: "/library?category=accident",
          cta: "See plans",
        },
        {
          id: "gap-hlth",
          title: "Low health cover",
          detail: "₹5L floater for 4 members",
          href: "/compare?ids=family-floater-care,optima-secure-5l,arogya-plus-5l",
          cta: "Compare top-ups",
        },
      ],
    };
  }

  let score = 15;
  const owned = new Set(session.ownedCategories);
  if (owned.has("health")) score += 30;
  if (owned.has("life")) score += 20;
  if (owned.has("accident")) score += 15;
  if (owned.has("motor")) score += 10;
  score += Math.min(10, session.uploadedPolicyIds.length * 5);
  score = Math.min(100, score);

  const label =
    score >= 80
      ? "Well protected"
      : score >= 50
        ? "Partly protected"
        : "Needs protection";

  const gaps: { id: string; title: string; detail: string; href: string; cta: string }[] =
    [];

  if (!owned.has("health")) {
    gaps.push({
      id: "gap-health",
      title: "No health cover",
      detail: "Hospital bills can wipe out savings",
      href: "/library?category=health",
      cta: "Browse health",
    });
  }
  if (!owned.has("accident")) {
    gaps.push({
      id: "gap-accident",
      title: "No accident cover",
      detail: "Disability & injury protection missing",
      href: "/library?category=accident",
      cta: "See PA plans",
    });
  }
  if (!owned.has("life") && gaps.length < 2) {
    gaps.push({
      id: "gap-life",
      title: "No term life cover",
      detail: "Protect dependents' income",
      href: "/library?category=life",
      cta: "See term plans",
    });
  }

  return { score, label, gaps: gaps.slice(0, 2) };
}
