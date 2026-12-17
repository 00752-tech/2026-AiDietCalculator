"use client"

// Opt-in "remember my numbers". Nothing is saved unless the visitor ticks the box.
// Values live only in this browser's localStorage and are never sent anywhere.

import { useEffect, useState } from "react"
import { ACTIVITY_LABELS, type Activity, type Goal, type Sex } from "@/lib/calculators"

export interface SavedInputs {
  units?: "metric" | "imperial"
  sex?: Sex
  age?: string
  height?: string
  weight?: string
  activity?: Activity
  goal?: Goal
}

const KEY = "aidc_saved_inputs_v1"
const NUM = /^\d{1,4}(\.\d{1,2})?$/

function clean(raw: unknown): SavedInputs {
  const o = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>
  const out: SavedInputs = {}
  if (o.units === "metric" || o.units === "imperial") out.units = o.units
  if (o.sex === "male" || o.sex === "female") out.sex = o.sex
  for (const k of ["age", "height", "weight"] as const) {
    const v = o[k]
    if (typeof v === "string" && NUM.test(v)) out[k] = v
  }
  if (typeof o.activity === "string" && Object.prototype.hasOwnProperty.call(ACTIVITY_LABELS, o.activity)) {
    out.activity = o.activity as Activity
  }
  if (o.goal === "lose" || o.goal === "maintain" || o.goal === "gain") out.goal = o.goal
  return out
}

function read(): SavedInputs | null {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return null
    const c = clean(JSON.parse(raw))
    return Object.keys(c).length ? c : null
  } catch {
    return null
  }
}

function write(v: SavedInputs) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(v))
  } catch {}
}

function erase() {
  try {
    window.localStorage.removeItem(KEY)
  } catch {}
}

export function useRememberInputs(apply: (s: SavedInputs) => void) {
  const [remember, setRememberState] = useState(false)

  useEffect(() => {
    const s = read()
    if (s) {
      apply(s)
      setRememberState(true)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function setRemember(on: boolean) {
    setRememberState(on)
    if (!on) erase()
  }

  function persist(values: SavedInputs) {
    if (!remember) return
    const existing = read() ?? {}
    const base: SavedInputs = { ...existing }
    // Heights and weights saved in another unit system would be wrong here, so drop them.
    if (existing.units && values.units && existing.units !== values.units) {
      delete base.height
      delete base.weight
    }
    write({ ...base, ...clean(values) })
  }

  return { remember, setRemember, persist }
}

export function RememberToggle({ checked, onChange }: { checked: boolean; onChange: (on: boolean) => void }) {
  return (
    <label className="flex items-start gap-2 text-xs leading-snug text-[#0F1B2A]/60">
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 h-4 w-4 shrink-0 accent-[#0E7C7B]"
      />
      <span>Remember my numbers on this device. They stay in this browser only and are never sent to us. Untick to erase them.</span>
    </label>
  )
}
