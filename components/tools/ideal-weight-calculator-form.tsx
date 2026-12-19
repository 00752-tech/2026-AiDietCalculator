"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { SEX_ITEMS } from "@/lib/select-labels"
import { AffiliateBridge } from "@/components/landing/affiliate-bridge"
import { CopyResultsButton } from "@/components/tools/copy-results"
import { inputRows } from "@/lib/sheet-inputs"
import { RememberToggle, useRememberInputs } from "@/components/tools/saved-inputs"
import { type Sex, idealWeightKg, inchesToCm, kgToLbs } from "@/lib/calculators"

type UnitSystem = "metric" | "imperial"

export function IdealWeightCalculatorForm() {
  const [units, setUnits] = useState<UnitSystem>("imperial")
  const [sex, setSex] = useState<Sex>("female")
  const [height, setHeight] = useState("")
  const [result, setResult] = useState<number | null>(null)

  const { remember, setRemember, persist } = useRememberInputs((s) => {
    if (s.units) setUnits(s.units)
    if (s.sex) setSex(s.sex)
    if (s.height) setHeight(s.height)
  })

  function handleUnitToggle(newUnits: UnitSystem) {
    if (!height) {
      setUnits(newUnits)
      return
    }
    // Convert input value to the new unit system
    if (newUnits === "imperial" && units === "metric") {
      setHeight(String(Math.round(Number(height) / 2.54 * 10) / 10))
    } else if (newUnits === "metric" && units === "imperial") {
      setHeight(String(Math.round(Number(height) * 2.54 * 10) / 10))
    }
    setUnits(newUnits)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!height) return
    persist({ units, sex, height })
    const heightCm = units === "metric" ? Number(height) : inchesToCm(Number(height))
    const weightKg = idealWeightKg(sex, heightCm)
    const rawResult = units === "metric" ? weightKg : kgToLbs(weightKg)
    
    // Round to clean integer to eliminate floating-point decimals
    setResult(Math.round(rawResult))
  }

  const unitLabel = units === "metric" ? "kg" : "lbs"

  return (
    <div className="rounded-2xl border border-[#0F1B2A]/10 bg-white p-6 shadow-sm md:p-8">
      {result === null ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="flex gap-2 border-b border-[#0F1B2A]/10 pb-4">
            <button
              type="button"
              onClick={() => handleUnitToggle("metric")}
              className={`text-xs font-medium uppercase tracking-wide px-3 py-1 rounded transition-colors ${
                units === "metric"
                  ? "bg-[#0E7C7B] text-white"
                  : "text-[#0F1B2A]/70 hover:text-[#0F1B2A]"
              }`}
            >
              cm/kg
            </button>
            <button
              type="button"
              onClick={() => handleUnitToggle("imperial")}
              className={`text-xs font-medium uppercase tracking-wide px-3 py-1 rounded transition-colors ${
                units === "imperial"
                  ? "bg-[#0E7C7B] text-white"
                  : "text-[#0F1B2A]/70 hover:text-[#0F1B2A]"
              }`}
            >
              in/lbs
            </button>
          </div>
          <div>
            <Label>Sex</Label>
            <Select items={SEX_ITEMS} value={sex} onValueChange={(v) => setSex(v as Sex)}>
              <SelectTrigger aria-label="Sex" className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="male">Male</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label htmlFor="height">Height ({units === "metric" ? "cm" : "in"})</Label>
            <Input id="height" type="number" inputMode="decimal" value={height} onChange={(e) => setHeight(e.target.value)} placeholder={units === "metric" ? "178" : "70"} />
          </div>
          <RememberToggle checked={remember} onChange={setRemember} />
          <Button type="submit" className="w-full rounded-full bg-[#0E7C7B] py-6 text-base font-medium text-white hover:bg-[#0E7C7B]/90">
            Calculate Ideal Weight
          </Button>
        </form>
      ) : (
        <div className="space-y-6 text-center">
          <div>
            <p className="font-mono text-6xl font-light text-[#0F1B2A]">{result} {unitLabel}</p>
            <p className="mt-3 text-base leading-relaxed text-[#0F1B2A]/70">estimated ideal weight (Devine formula)</p>
          </div>
          <CopyResultsButton
            summary={`My estimated reference weight (Devine formula): ${result} ${unitLabel}.`}
            path="/tools/ideal-weight-calculator"
            sheet={{
              fileName: "my-reference-weight",
              title: "Ideal weight calculator",
              path: "/tools/ideal-weight-calculator",
              method: "Devine formula (a reference number, not a health target)",
              inputs: inputRows({ units, sex, height }),
              results: [
                [`Reference weight (${unitLabel === "kg" ? "kg" : "lb"})`, result],
              ],
            }}
          />
          <AffiliateBridge calculator="ideal-weight" personal={{ weight: result, weightUnit: unitLabel }} />
          <button onClick={() => setResult(null)} className="text-base text-[#0F1B2A]/70 underline underline-offset-4">
            Recalculate
          </button>
        </div>
      )}
    </div>
  )
}
