"use client"

import { useState } from "react"

const BASE = "https://aidietcalculator.com"

export function CopyResultsButton({ summary, path }: { summary: string; path: string }) {
  const [state, setState] = useState<"idle" | "copied" | "manual">("idle")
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

  return (
    <div className="space-y-2">
      <button
        type="button"
        onClick={copy}
        className="rounded-full border border-[#0E7C7B]/40 px-4 py-2 text-xs font-semibold text-[#0B5F5E] transition-colors hover:bg-[#E3F3F2]"
      >
        {state === "copied" ? "Copied" : "Copy my results"}
      </button>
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
        {state === "copied" ? "Results copied" : ""}
      </span>
    </div>
  )
}
