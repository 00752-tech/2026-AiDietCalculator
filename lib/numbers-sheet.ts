// Builds the free "my numbers" file in the visitor's browser (.xlsx or .csv). Loaded only when they click download.
// No projections, no outcome promises: their inputs, their estimates, and an empty log to fill in.

import { buildXlsx, type XCell, type XSheet } from "@/lib/xlsx-lite"
import type { NumbersSheetSpec } from "@/lib/sheet-inputs"

function numbersSheets(spec: NumbersSheetSpec): XSheet[] {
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
  return sheets
}

export function buildNumbersWorkbook(spec: NumbersSheetSpec): Uint8Array {
  return buildXlsx(numbersSheets(spec))
}

// CSV for people without Excel: opens in Notepad, Google Sheets, Numbers and any phone app.
// One file, so the log (if any) follows the numbers after a blank line.
const csvCell = (c: XCell): string => {
  if (c === null) return ""
  let s = String(c)
  if (typeof c === "string" && /^[=+\-@\t\r]/.test(s)) s = "'" + s
  return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
}

export function buildNumbersCsv(spec: NumbersSheetSpec): string {
  const lines: string[] = []
  numbersSheets(spec).forEach((sheet, i) => {
    if (i > 0) lines.push("", csvCell(sheet.name))
    for (const r of sheet.rows) lines.push(r.map(csvCell).join(","))
  })
  return "\uFEFF" + lines.join("\r\n") + "\r\n"
}
