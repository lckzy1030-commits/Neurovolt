export const PLAN_KEY = "nv-plan";

export type PlanTier = "free" | "pro";

export function readPlan(): PlanTier {
  if (typeof window === "undefined") return "free";
  try {
    const raw = window.localStorage.getItem(PLAN_KEY);
    if (!raw) return "free";
    const parsed = JSON.parse(raw) as { tier?: string };
    return parsed.tier === "pro" ? "pro" : "free";
  } catch {
    return "free";
  }
}

export function writePlan(tier: PlanTier) {
  window.localStorage.setItem(PLAN_KEY, JSON.stringify({ tier, at: Date.now() }));
  window.dispatchEvent(new CustomEvent("nv-plan", { detail: { tier } }));
}
