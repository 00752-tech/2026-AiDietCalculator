// Builds the free "my numbers" workbook in the visitor's browser. Loaded only when they click download.
// No projections, no outcome promises: their inputs, their estimates, and an empty log to fill in.

import { buildXlsx, type XCell, type XSheet } from "@/lib/xlsx-lite"
import type { NumbersSheetSpec } from "@/lib/sheet-inputs"

export function buildNumbersWorkbook(spec: NumbersSheetSpec): Uint8Array {
  const date = new Date().toISOString().slice(0, 10)
  const rows: XCell[][] = []
  const bold: number[] = []
  const section = (label: string) => {
    bold.push(rows.length)
    rows.push([label])
  }

  section(`${spec.title}: my numbers`)
  rows.push(["Estimates only, not medical advice."])
  rows.push([])
  section("Inputs")
  for (const [k, v] of spec.inputs) rows.push([k, v])
  rows.push([])
  section("Results")
  for (const [k, v] of spec.results) rows.push([k, v])
  rows.push([])
  section("Notes")
  rows.push([`Method: ${spec.method}`])
  rows.push(["These are estimates for general information. Real needs vary from person to person."])
  rows.push([`Created in your browser on ${date}. Nothing was sent to any server.`])
  rows.push([`Calculate again: https://aidietcalculator.com${spec.path}`])

  const sheets: XSheet[] = [{ name: "My numbers", rows, boldRows: bold, widths: [38, 34] }]

  if (spec.log) {
    const logRows: XCell[][] = [["Week", "Date", `Weight (${spec.log.weightUnit})`, "Average daily calories", "Notes"]]
    for (let w = 1; w <= 12; w++) logRows.push([w, null, null, null, null])
    sheets.push({ name: "12-week log", rows: logRows, boldRows: [0], widths: [8, 14, 16, 22, 40] })
  }
  return buildXlsx(sheets)
}
