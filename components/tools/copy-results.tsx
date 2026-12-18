"use client"

import { useState } from "react"
import type { NumbersSheetSpec } from "@/lib/sheet-inputs"

const BASE = "https://aidietcalculator.com"
const BTN =
  "rounded-full border border-[#0E7C7B]/40 px-4 py-2 text-xs font-semibold text-[#0B5F5E] transition-colors hover:bg-[#E3F3F2]"

function saveFile(part: BlobPart, type: string, name: string) {
  const url = URL.createObjectURL(new Blob([part], { type }))
  const a = document.createElement("a")
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

export function CopyResultsButton({
  summary,
  path,
  sheet,
}: {
  summary: string
  path: string
  sheet?: NumbersSheetSpec
}) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle")
  const [dl, setDl] = useState<"idle" | "done" | "error">("idle")
  const text = `${summary} Estimate only, not medical advice. Calculate yours: ${BASE}${path}?utm_source=share&utm_medium=copy_results&utm_campaign=my_numbers`

  async function copy() {
    try {
      await navigator.clipboard.writeText(text)
      setState("copied")
      setTimeout(() => setState("idle"), 2500)
      return
    } catch {}
    try {
      const ta = document.createElement("textarea")
      ta.value = text
      ta.setAttribute("readonly", "")
      ta.style.position = "fixed"
      ta.style.opacity = "0"
      document.body.appendChild(ta)
      ta.select()
      const ok = document.execCommand("copy")
      document.body.removeChild(ta)
      if (ok) {
        setState("copied")
        setTimeout(() => setState("idle"), 2500)
        return
      }
    } catch {}
    setState("manual")
  }

  async function download() {
    if (!sheet) return
    try {
      const { buildNumbersWorkbook } = await import("@/lib/numbers-sheet")
      saveFile(
        buildNumbersWorkbook(sheet) as BlobPart,
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        `${sheet.fileName}.xlsx`,
      )
      setDl("done")
      setTimeout(() => setDl("idle"), 2500)
    } catch {
      setDl("error")
    }
  }

  async function downloadCsv() {
    if (!sheet) return
    try {
      const { buildNumbersCsv } = await import("@/lib/numbers-sheet")
      saveFile(buildNumbersCsv(sheet), "text/csv;charset=utf-8", `${sheet.fileName}.csv`)
      setDl("done")
      setTimeout(() => setDl("idle"), 2500)
    } catch {
      setDl("error")
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap justify-center gap-2">
        <button type="button" onClick={copy} className={BTN}>
          {state === "copied" ? "Copied" : "Copy my results"}
        </button>
        {sheet && (
          <button type="button" onClick={download} className={BTN}>
            {dl === "done" ? "Downloaded" : "Download spreadsheet"}
          </button>
        )}
      </div>
      {sheet && (
        <p className="text-xs text-[#0F1B2A]/50">
          {dl === "error" ? (
            "The download did not start in this browser. Try copying your results instead."
          ) : (
            <>
              Built in your browser. Nothing is sent anywhere. No Excel?{" "}
              <button type="button" onClick={downloadCsv} className="underline underline-offset-2 hover:text-[#0B5F5E]">
                Download as CSV
              </button>
            </>
          )}
        </p>
      )}
      {state === "manual" && (
        <textarea
          readOnly
          rows={3}
          value={text}
          onFocus={(e) => e.currentTarget.select()}
          aria-label="Your results, ready to copy"
          className="w-full rounded-lg border border-[#0F1B2A]/15 bg-white p-2 text-left text-xs text-[#0F1B2A]/70"
        />
      )}
      <span role="status" aria-live="polite" className="sr-only">
        {state === "copied" ? "Results copied" : dl === "done" ? "Spreadsheet downloaded" : ""}
      </span>
    </div>
  )
}
