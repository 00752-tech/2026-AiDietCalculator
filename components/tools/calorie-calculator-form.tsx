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
import { REFERENCE_PROFILES, exampleLabel, type ReferenceKey } from "@/lib/reference-profiles"
import {
  type Sex,
  type Activity,
  type Goal,
  ACTIVITY_LABELS,
  bmr as calcBmr,
  tdee as calcTdee,
  calorieTarget,
  inchesToCm,
  lbsToKg,
} from "@/lib/calculators"

type UnitSystem = "metric" | "imperial"

export function CalorieCalculatorForm() {
  const [units, setUnits] = useState<UnitSystem>("imperial")
  const [sex, setSex] = useState<Sex>("female")
  const [age, setAge] = useState("")
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [activity, setActivity] = useState<Activity>("light")
  const [goal, setGoal] = useState<Goal>("lose")
  const [result, setResult] = useState<{ tdee: number; target: number } | null>(null)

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

  function calculate(v: {
    units: UnitSystem
    sex: Sex
    age: string
    height: string
    weight: string
    activity: Activity
    goal: Goal
  }) {
    const heightCm = v.units === "metric" ? Number(v.height) : inchesToCm(Number(v.height))
    const weightKg = v.units === "metric" ? Number(v.weight) : lbsToKg(Number(v.weight))
    const bmrValue = calcBmr(v.sex, weightKg, heightCm, Number(v.age))
    const tdeeValue = calcTdee(bmrValue, v.activity)
    setResult({ tdee: tdeeValue, target: calorieTarget(tdeeValue, v.goal) })
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!canSubmit) return
    persist({ units, sex, age, height, weight, activity, goal })
    calculate({ units, sex, age, height, weight, activity, goal })
  }

  // Example buttons fill the form and calculate in one tap. They never save to the device.
  function applyExample(key: ReferenceKey) {
    const p = REFERENCE_PROFILES[key]
    const v = {
      units: "imperial" as const,
      sex: p.sex,
      age: String(p.age),
      height: String(p.inch),
      weight: String(p.lb),
      activity: "sedentary" as const,
      goal: "maintain" as const,
    }
    setUnits(v.units)
    setSex(v.sex)
    setAge(v.age)
    setHeight(v.height)
    setWeight(v.weight)
    setActivity(v.activity)
    setGoal(v.goal)
    calculate(v)
  }

  return (
    <div className="rounded-2xl border border-[#0F1B2A]/10 bg-white p-6 shadow-sm md:p-8">
      {!result ? (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="rounded-lg bg-[#F7F9FA] p-3">
            <p className="mb-2 text-xs text-[#0F1B2A]/70">Same weight, different calories. Try both examples:</p>
            <div className="flex flex-col gap-2 sm:flex-row">
              {(Object.keys(REFERENCE_PROFILES) as ReferenceKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => applyExample(key)}
                  className="rounded-full border border-[#0E7C7B]/40 px-3 py-1.5 text-left text-xs font-medium text-[#0B5F5E] transition-colors hover:bg-[#E3F3F2]"
                >
                  {exampleLabel(REFERENCE_PROFILES[key])}
                </button>
              ))}
            </div>
          </div>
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
              <Input id="age" type="number" value={age} onChange={(e) => setAge(e.target.value)} placeholder="42" />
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
            Calculate Calories
          </Button>
        </form>
      ) : (
        <div className="space-y-6 text-center">
          <div className="rounded-xl bg-[#0F1B2A] p-6 font-mono text-white">
            <div className="flex items-baseline justify-between border-b border-white/10 py-3">
              <span className="text-xs uppercase tracking-wide text-white/50">Maintenance calories</span>
              <span className="text-base">{result.tdee} kcal/day</span>
            </div>
            <div className="flex items-baseline justify-between py-3">
              <span className="text-xs uppercase tracking-wide text-white/50">Your target</span>
              <span className="text-2xl text-[#4FD1D0]">{result.target} kcal/day</span>
            </div>
          </div>
          <CopyResultsButton
            summary={`My estimated maintenance calories: ${result.tdee.toLocaleString("en-US")} kcal/day. Target for my goal: ${result.target.toLocaleString("en-US")} kcal/day.`}
            path="/tools/calorie-calculator"
            sheet={{
              fileName: "my-calorie-numbers",
              title: "Calorie calculator",
              path: "/tools/calorie-calculator",
              method: "Mifflin-St Jeor equation with standard activity multipliers (see the calculator page)",
              inputs: inputRows({ units, sex, age, height, weight, activity, goal }),
              results: [
                ["Maintenance calories (kcal/day)", result.tdee],
                ["Daily target for my goal (kcal/day)", result.target],
              ],
              log: { weightUnit: units === "metric" ? "kg" : "lb" },
            }}
          />
          <AffiliateBridge calculator="calorie" personal={{ target: result.target, goal }} />
          <button onClick={() => setResult(null)} className="text-base text-[#0F1B2A]/70 underline underline-offset-4">
            Recalculate
          </button>
        </div>
      )}
    </div>
  )
}
