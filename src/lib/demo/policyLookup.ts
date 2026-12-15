import { ALL_SEED_POLICIES } from "./catalog";
import type { DemoPolicy } from "./seedData";

export function findPolicySync(id: string): DemoPolicy {
  if (typeof window !== "undefined") {
    try {
      const cached = sessionStorage.getItem(`insuro_policy_${id}`);
      if (cached) return JSON.parse(cached) as DemoPolicy;
    } catch {
      // Ignore parse errors
    }
  }
  return ALL_SEED_POLICIES.find((p) => p.id === id) ?? ALL_SEED_POLICIES[0];
}
