// What goes into the free "Download spreadsheet" file. Kept tiny so it can load with the page;
// the file itself is built only when the visitor clicks (lib/numbers-sheet.ts, loaded on demand).

import { ACTIVITY_LABELS, type Activity, type Goal } from "@/lib/calculators"

export type SheetValue = string | number

export interface NumbersSheetSpec {
  fileName: string
  title: string
  path: string
  method: string
  inputs: [string, SheetValue][]
  results: [string, SheetValue][]
  log?: { weightUnit: "kg" | "lb" }
}

const GOALS: Record<Goal, string> = { lose: "Lose weight", maintain: "Maintain weight", gain: "Gain weight" }

export function inputRows(v: {
  units: "metric" | "imperial"
  sex?: string
  age?: string
  height?: string
  weight?: string
  activity?: Activity
  goal?: Goal
}): [string, SheetValue][] {
  const metric = v.units === "metric"
  const rows: [string, SheetValue][] = []
  if (v.sex) rows.push(["Sex", v.sex])
  if (v.age) rows.push(["Age (years)", Number(v.age)])
  if (v.height) rows.push([`Height (${metric ? "cm" : "in"})`, Number(v.height)])
  if (v.weight) rows.push([`Weight (${metric ? "kg" : "lb"})`, Number(v.weight)])
  if (v.activity) rows.push(["Activity level", ACTIVITY_LABELS[v.activity]])
  if (v.goal) rows.push(["Goal", GOALS[v.goal]])
  return rows
}
