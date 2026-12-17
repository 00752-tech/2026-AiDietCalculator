// The two reference people used on the calorie and BMR pages, in the short videos,
// and by the "try an example" buttons. Entered the way a US visitor would (inches and pounds).
// lib/tool-content.ts imports these, so the page text, the videos and the buttons can never drift apart.

export const REFERENCE_PROFILES = {
  a: { sex: "male", age: 30, inch: 71, lb: 176 },
  b: { sex: "female", age: 50, inch: 63, lb: 176 },
} as const

export type ReferenceKey = keyof typeof REFERENCE_PROFILES

export function exampleLabel(p: { sex: "male" | "female"; age: number; inch: number; lb: number }): string {
  return `${p.age}-year-old ${p.sex === "male" ? "man" : "woman"}, ${Math.floor(p.inch / 12)} ft ${p.inch % 12} in, ${p.lb} lb`
}
