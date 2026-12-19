// Labels for the dropdowns, so a closed field shows "Light (1-3 sessions/week)" instead of the raw value "light".
// The lists inside the dropdowns are unchanged; these maps just tell the field which label belongs to each value.

import { ACTIVITY_LABELS } from "@/lib/calculators"

export const SEX_ITEMS = { female: "Female", male: "Male" }
export const ACTIVITY_ITEMS = ACTIVITY_LABELS
export const GOAL_ITEMS = { lose: "Lose weight", maintain: "Maintain weight", gain: "Gain weight" }
export const PROTEIN_GOAL_ITEMS = { lose: "Lose weight", maintain: "Maintain", gain: "Build muscle" }

// Mirrors calorieTarget() in lib/calculators.ts: 500 below, 300 above, floor of 1,200 when losing.
export function goalNote(goal: "lose" | "maintain" | "gain"): string {
  if (goal === "lose")
    return "Your target will be about 500 calories a day below your estimated maintenance, with a floor of 1,200. A planning convention, not personal advice."
  if (goal === "gain")
    return "Your target will be about 300 calories a day above your estimated maintenance. A planning convention, not personal advice."
  return "Your target will equal your estimated maintenance calories."
}
