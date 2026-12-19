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
import { SEX_ITEMS, ACTIVITY_ITEMS, GOAL_ITEMS, goalNote } from "@/lib/select-labels"
import { AffiliateBridge } from "@/components/landing/affiliate-bridge"
import { CopyResultsButton } from "@/components/tools/copy-results"
import { inputRows } from "@/lib/sheet-inputs"
import { RememberToggle, useRememberInputs } from "@/components/tools/saved-inputs"
import {
  type Sex,
  type Activity,
  type Goal,
  ACTIVITY_LABELS,
  bmr as calcBmr,
  tdee as calcTdee,
  calorieTarget,
  macroSplit,
  type MacroSplit,
  inchesToCm,
  lbsToKg,
} from "@/lib/calculators"

type UnitSystem = "metric" | "imperial"

export function MacroCalculatorForm() {
  const [units, setUnits] = useState<UnitSystem>("imperial")
  const [sex, setSex] = useState<Sex>("female")
  const [age, setAge] = useState("")
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [activity, setActivity] = useState<Activity>("light")
  const [goal, setGoal] = useState<Goal>("lose")
  const [result, setResult] = useState<MacroSplit | null>(null)

  const { remember, setRemember, persist } = useRememberInputs((s) => {
    if (s.units) setUnits(s.units)
    if (s.sex) setSex(s.sex)
    if (s.age) setAge(s.age)
    if (s.height) setHeight(s.height)
    if (s.weight) setWeight(s.weight)
    if (s.activity) setActivity(s.activity)
    if (s.goal) setGoal(s.goal)
  })

  const canSubmit = age && height && weight

  function handleUnitToggle(newUnits: UnitSystem) {
    if (!height || !weight) {
      setUnits(newUnits)
      return
    }
    // Convert input values to the new unit system
    if (newUnits === "imperial" && units === "metric") {
      setHeight(String(Math.round(Number(height) / 2.54 * 10) / 10))
      setWeight(String(Math.round(Number(weight) * 2.20462 * 10) / 10))
    } else if (newUnits === "metric" && units === "imperial") {
      setHeight(String(Math.round(Number(height) * 2.54 * 10) / 10))
      setWeight(String(Math.round(Number(weight) / 2.20462 * 10) / 10))
    }
    setUnits(newUnits)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    persist({ units, sex, age, height, weight, activity, goal })
    const heightCm = units === "metric" ? Number(height) : inchesToCm(Number(height))
    const weightKg = units === "metric" ? Number(weight) : lbsToKg(Number(weight))
    const bmrValue = calcBmr(sex, weightKg, heightCm, Number(age))
    const target = calorieTarget(calcTdee(bmrValue, activity), goal)
    setResult(macroSplit(target, weightKg, goal))
  }

  return (
    <div className="rounded-2xl border border-[#0F1B2A]/10 bg-white p-6 shadow-sm md:p-8">
      {!result ? (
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
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="age">Age</Label>
              <Input id="age" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="35" />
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
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="height">Height ({units === "metric" ? "cm" : "in"})</Label>
              <Input id="height" type="number" inputMode="decimal" value={height} onChange={(e) => setHeight(e.target.value)} placeholder={units === "metric" ? "165" : "65"} />
            </div>
            <div>
              <Label htmlFor="weight">Weight ({units === "metric" ? "kg" : "lbs"})</Label>
              <Input id="weight" type="number" inputMode="decimal" value={weight} onChange={(e) => setWeight(e.target.value)} placeholder={units === "metric" ? "72" : "160"} />
            </div>
          </div>
          <div>
            <Label>Activity level</Label>
            <Select items={ACTIVITY_ITEMS} value={activity} onValueChange={(v) => setActivity(v as Activity)}>
              <SelectTrigger aria-label="Activity level" className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                {(Object.keys(ACTIVITY_LABELS) as Activity[]).map((key) => (
                  <SelectItem key={key} value={key}>{ACTIVITY_LABELS[key]}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div>
            <Label>Goal</Label>
            <Select items={GOAL_ITEMS} value={goal} onValueChange={(v) => setGoal(v as Goal)}>
              <SelectTrigger aria-label="Goal" className="w-full"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="lose">Lose weight</SelectItem>
                <SelectItem value="maintain">Maintain weight</SelectItem>
                <SelectItem value="gain">Gain weight</SelectItem>
              </SelectContent>
            </Select>
            <p className="mt-1.5 text-xs text-[#0F1B2A]/70">{goalNote(goal)}</p>
          </div>
          <RememberToggle checked={remember} onChange={setRemember} />
          <Button type="submit" className="w-full rounded-full bg-[#0E7C7B] py-6 text-base font-medium text-white hover:bg-[#0E7C7B]/90">
            Calculate Macros
          </Button>
        </form>
      ) : (
        <div className="space-y-6 text-center">
          <div className="grid grid-cols-3 gap-3 rounded-xl bg-[#0F1B2A] p-6 font-mono text-white">
            <div>
              <p className="text-4xl font-light text-[#4FD1D0]">{result.proteinG}g</p>
              <p className="mt-2 text-sm uppercase tracking-wide text-white/50">Protein</p>
            </div>
            <div>
              <p className="text-4xl font-light text-white">{result.carbG}g</p>
              <p className="mt-2 text-sm uppercase tracking-wide text-white/50">Carbs</p>
            </div>
            <div>
              <p className="text-4xl font-light text-white">{result.fatG}g</p>
              <p className="mt-2 text-sm uppercase tracking-wide text-white/50">Fat</p>
            </div>
          </div>
          <CopyResultsButton
            summary={`My estimated daily macros: ${result.proteinG} g protein, ${result.carbG} g carbohydrate, ${result.fatG} g fat.`}
            path="/tools/macro-calculator"
            sheet={{
              fileName: "my-macro-numbers",
              title: "Macro calculator",
              path: "/tools/macro-calculator",
              method: "Mifflin-St Jeor equation, standard activity multipliers, protein per kg of body weight, fat at 28% of calories",
              inputs: inputRows({ units, sex, age, height, weight, activity, goal }),
              results: [
                ["Protein (g/day)", result.proteinG],
                ["Carbohydrate (g/day)", result.carbG],
                ["Fat (g/day)", result.fatG],
                ["Calories from these amounts (approx. kcal/day)", result.proteinG * 4 + result.carbG * 4 + result.fatG * 9],
              ],
              log: { weightUnit: units === "metric" ? "kg" : "lb" },
            }}
          />
          <AffiliateBridge calculator="macro" personal={{ proteinG: result.proteinG, goal }} />
          <button onClick={() => setResult(null)} className="text-base text-[#0F1B2A]/70 underline underline-offset-4">
            Recalculate
          </button>
        </div>
      )}
    </div>
  )
}
