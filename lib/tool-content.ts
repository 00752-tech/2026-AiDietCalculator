// Page content for the six calculator pages.
// Every number below is computed from lib/calculators.ts, so the text can never drift from the tools.
// Examples are written in pounds and feet/inches first (the calculators default to imperial), with metric alongside.
// The FAQ JSON-LD on each page is built from `followups`, so structured data always matches the visible text.

import {
  bmr,
  tdee,
  calorieTarget,
  macroSplit,
  proteinTarget,
  bmi,
  bmiCategory,
  idealWeightKg,
  inchesToCm,
  lbsToKg,
  kgToLbs,
} from "@/lib/calculators"
import { REFERENCE_PROFILES } from "@/lib/reference-profiles"

export type ToolSlug = "calorie" | "bmr" | "macro" | "protein" | "bmi" | "ideal-weight"

export interface ToolFaq {
  q: string
  a: string
}

export interface ToolContentData {
  answer: string
  method: { equation: string; inputs: string; excludes: string }
  table: { title: string; head: string[]; rows: string[][] }
  followups: ToolFaq[]
  limits: string[]
  next: { name: string; href: string; line: string }
}

const n = (x: number) => x.toLocaleString("en-US")
const ftin = (inches: number) => `${Math.floor(inches / 12)} ft ${Math.round(inches % 12)} in`
const diff = (d: number) => (d > 0 ? `+${d}` : String(d))

// Two reference profiles, entered the way a US visitor would enter them (inches and pounds).
// The calorie and BMR pages and the short videos use these same two people.
const A = REFERENCE_PROFILES.a
const B = REFERENCE_PROFILES.b
const kgA = lbsToKg(A.lb)
const cmA = inchesToCm(A.inch)
const kgB = lbsToKg(B.lb)
const cmB = inchesToCm(B.inch)
const A_TXT = `${ftin(A.inch)} and ${A.lb} lb (about 180 cm, 80 kg)`
const bmrA = bmr(A.sex, kgA, cmA, A.age)
const bmrB = bmr(B.sex, kgB, cmB, B.age)
const tA = {
  sedentary: tdee(bmrA, "sedentary"),
  light: tdee(bmrA, "light"),
  moderate: tdee(bmrA, "moderate"),
  very: tdee(bmrA, "very"),
}
const tB = {
  sedentary: tdee(bmrB, "sedentary"),
  light: tdee(bmrB, "light"),
  moderate: tdee(bmrB, "moderate"),
}
const gap = tA.sedentary - tB.sedentary

const LIMITS = [
  "Results are estimates from a published equation, not measurements of your own metabolism.",
  "This tool is not medical advice and is not a diagnosis, a prescription or a guarantee of any result.",
  "It is not for children, or for anyone who is pregnant, nursing or managing a medical condition, unless a healthcare professional is guiding the numbers.",
]

// Macro examples: Person A (sedentary) under each goal, exactly as the macro calculator computes them.
const goalRow = (goal: "maintain" | "gain" | "lose") => {
  const cals = calorieTarget(tA.sedentary, goal)
  return { goal, cals, ...macroSplit(cals, kgA, goal) }
}
const mMaintain = goalRow("maintain")
const mGain = goalRow("gain")
const mLose = goalRow("lose")
// Same calories, different goal: isolates the effect of the protein factor.
const same = (goal: "maintain" | "gain" | "lose") => macroSplit(tA.sedentary, kgA, goal)

// Protein, per pound.
const pt = (lb: number, goal: "maintain" | "gain" | "lose") => proteinTarget(lbsToKg(lb), goal)

// BMI: close to the same BMI at four heights (weights rounded to whole pounds).
const bmiBase = bmi(kgA, cmA)
const bmiAt = (inch: number, lb: number) => bmi(lbsToKg(lb), inchesToCm(inch))
const lbForBase = (inch: number) => Math.round(kgToLbs(bmiBase * (inchesToCm(inch) / 100) ** 2))
const bmiRows = [63, 67, 71, 75].map((inch) => {
  const lb = lbForBase(inch)
  const v = bmiAt(inch, lb)
  return [ftin(inch), `${lb} lb`, String(v), bmiCategory(v).label]
})
const lbPerTen = bmiAt(A.inch, A.lb + 10)

// Ideal weight: Devine result vs the weight span at BMI 18.5 to 24.9, per height (pounds).
const devineLb = (sex: "male" | "female", inch: number) => Math.round(kgToLbs(idealWeightKg(sex, inchesToCm(inch))))
const spanLb = (inch: number) => {
  const m2 = (inchesToCm(inch) / 100) ** 2
  return `${n(Math.round(kgToLbs(18.5 * m2)))} to ${n(Math.round(kgToLbs(24.9 * m2)))} lb`
}
const idealRows = [63, 67, 71, 75].map((inch) => [
  ftin(inch),
  `${devineLb("male", inch)} lb`,
  `${devineLb("female", inch)} lb`,
  spanLb(inch),
])

export const TOOL_CONTENT: Record<ToolSlug, ToolContentData> = {
  calorie: {
    answer: `For a 30-year-old man, ${A_TXT}, with a sedentary routine, estimated maintenance is about ${n(tA.sedentary)} calories a day. A 50-year-old woman at the same ${B.lb} lb who is ${ftin(B.inch)} and sedentary comes out near ${n(tB.sedentary)}, so weight alone does not set the number.`,
    method: {
      equation: `Mifflin-St Jeor estimates your resting calories (BMR): 4.536 × weight in pounds + 15.875 × height in inches − 5 × age, then +5 for men or −161 for women. That number is multiplied by an activity factor: 1.2 sedentary, 1.375 light, 1.55 moderate, 1.725 very active. A lose goal subtracts 500 calories but will not set a target below 1,200 calories, or below maintenance when maintenance is already under 1,200. A gain goal adds 300 calories. The same equation in metric is 10 × kg + 6.25 × cm − 5 × age, and the calculator accepts either unit.`,
      inputs: "Sex, age, height, weight, activity level and goal.",
      excludes:
        "It does not include body composition (muscle versus fat), medical conditions, medications, pregnancy, or day-to-day changes in how much you move.",
    },
    table: {
      title: `Same weight (${A.lb} lb), different profile and activity`,
      head: ["Profile", "Resting (BMR)", "Activity", "Maintenance"],
      rows: [
        [`Man, 30, ${ftin(A.inch)}`, n(bmrA), "Sedentary", n(tA.sedentary)],
        [`Man, 30, ${ftin(A.inch)}`, n(bmrA), "Light", n(tA.light)],
        [`Man, 30, ${ftin(A.inch)}`, n(bmrA), "Moderate", n(tA.moderate)],
        [`Woman, 50, ${ftin(B.inch)}`, n(bmrB), "Sedentary", n(tB.sedentary)],
        [`Woman, 50, ${ftin(B.inch)}`, n(bmrB), "Light", n(tB.light)],
        [`Woman, 50, ${ftin(B.inch)}`, n(bmrB), "Moderate", n(tB.moderate)],
      ],
    },
    followups: [
      {
        q: "Do two people at the same weight burn the same calories?",
        a: `No. At ${A.lb} lb and a sedentary routine, the 30-year-old man above is estimated at ${n(tA.sedentary)} calories and the 50-year-old woman at ${n(tB.sedentary)}, a gap of ${n(gap)} calories. Age, height and sex all enter the equation alongside weight.`,
      },
      {
        q: "How close can you guess your own maintenance calories?",
        a: `Guesses based on weight alone can miss, because the estimate also depends on age, height, sex and activity. Two ${A.lb} lb adults land ${n(gap)} calories apart at the same activity level. Enter your own numbers above, then compare the result with your guess.`,
      },
      {
        q: "Is maintenance one number or a range?",
        a: `The calculator shows one figure, but it is an estimate. Change only the activity level for the same ${A.lb} lb man and the result moves from ${n(tA.sedentary)} to ${n(tA.light)} to ${n(tA.moderate)}. Real maintenance also shifts with how much you move on a given day, so treat the result as a starting point inside a range.`,
      },
      {
        q: "What changes the calorie estimate the most?",
        a: `Within the equation, sex shifts resting calories by 166, each 10 pounds of weight by about 45, each inch of height by about 16, and each 10 years of age by 50. The activity setting multiplies the total: for the same man, sedentary is ${n(tA.sedentary)} and very active is ${n(tA.very)}.`,
      },
      {
        q: "Should I eat back the calories I burn exercising?",
        a: "Usually not on top of the activity setting. The activity level already builds your typical weekly exercise into the maintenance estimate, so adding workout calories as well can count the same movement twice. Fitness-tracker calorie counts are also estimates and can be off by a wide margin. If your routine changes, change the activity level instead.",
      },
      {
        q: "How often should I recalculate?",
        a: "Recalculate when your weight, activity level or goal changes in a way you can notice, and every few weeks if you are actively changing how much you eat. In this equation each 10 pounds of weight moves the estimate by about 45 calories, so the number drifts as your weight does.",
      },
    ],
    limits: LIMITS,
    next: {
      name: "Macro Calculator",
      href: "/tools/macro-calculator",
      line: "Turn your calorie number into a protein, fat and carbohydrate split.",
    },
  },

  bmr: {
    answer: `For a 30-year-old man, ${A_TXT}, estimated BMR is about ${n(bmrA)} calories a day, the energy the body is estimated to use at rest. A 50-year-old woman at the same ${B.lb} lb who is ${ftin(B.inch)} comes out near ${n(bmrB)}.`,
    method: {
      equation:
        "Mifflin-St Jeor: 4.536 × weight in pounds + 15.875 × height in inches − 5 × age, then +5 for men or −161 for women. The result is rounded to the nearest calorie. The same equation in metric is 10 × kg + 6.25 × cm − 5 × age, and the calculator accepts either unit.",
      inputs: "Sex, age, height and weight.",
      excludes:
        "It does not include activity (the Calorie Calculator adds that), muscle versus fat, medical conditions or medications.",
    },
    table: {
      title: `One change at a time from a 30-year-old man, ${ftin(A.inch)}, ${A.lb} lb`,
      head: ["Change", "Profile", "BMR", "Difference"],
      rows: [
        ["Baseline", `Man, 30, ${ftin(A.inch)}, ${A.lb} lb`, n(bmrA), "—"],
        ["10 years older", `Man, 40, ${ftin(A.inch)}, ${A.lb} lb`, n(bmr("male", kgA, cmA, 40)), diff(bmr("male", kgA, cmA, 40) - bmrA)],
        ["4 inches taller", `Man, 30, ${ftin(A.inch + 4)}, ${A.lb} lb`, n(bmr("male", kgA, inchesToCm(A.inch + 4), 30)), diff(bmr("male", kgA, inchesToCm(A.inch + 4), 30) - bmrA)],
        ["22 lb heavier", `Man, 30, ${ftin(A.inch)}, ${A.lb + 22} lb`, n(bmr("male", lbsToKg(A.lb + 22), cmA, 30)), diff(bmr("male", lbsToKg(A.lb + 22), cmA, 30) - bmrA)],
        ["Female instead", `Woman, 30, ${ftin(A.inch)}, ${A.lb} lb`, n(bmr("female", kgA, cmA, 30)), diff(bmr("female", kgA, cmA, 30) - bmrA)],
      ],
    },
    followups: [
      {
        q: "What is the difference between BMR and TDEE?",
        a: `BMR is the resting estimate (${n(bmrA)} for the man above). TDEE, or total daily energy expenditure, multiplies BMR by an activity factor: ${n(tA.sedentary)} sedentary or ${n(tA.light)} lightly active for the same man. The Calorie Calculator applies that step.`,
      },
      {
        q: "How many calories does the body burn at 2 AM?",
        a: `A BMR estimate is a daily figure. Spread evenly across 24 hours, ${n(bmrA)} calories is about ${Math.round(bmrA / 24)} calories an hour. Actual hourly use varies, so that is an average, not a measurement of sleep.`,
      },
      {
        q: "Why does BMR change with age and weight?",
        a: `In the equation each extra year of age lowers the estimate by 5 calories, and each extra pound raises it by about 4.5. Ten years older moves the man above from ${n(bmrA)} to ${n(bmr("male", kgA, cmA, 40))}; ten pounds heavier moves him to ${n(bmr("male", lbsToKg(A.lb + 10), cmA, 30))}.`,
      },
    ],
    limits: LIMITS,
    next: {
      name: "Calorie Calculator",
      href: "/tools/calorie-calculator",
      line: "Add your activity level to turn BMR into a daily maintenance estimate.",
    },
  },

  macro: {
    answer: `For a 30-year-old man, ${A_TXT}, sedentary, with a maintain goal, the estimated target is ${n(mMaintain.cals)} calories: ${mMaintain.proteinG} g protein, ${mMaintain.fatG} g fat and ${mMaintain.carbG} g carbohydrate. A different goal changes both the calories and the protein, as the table shows.`,
    method: {
      equation:
        "Calories are estimated the same way as in the Calorie Calculator (Mifflin-St Jeor times an activity factor, adjusted for your goal). Protein is about 0.73 g per pound of body weight for maintain, 0.82 for gain or 1.0 for lose (exactly 1.6, 1.8 or 2.2 g per kg). Fat is 28% of calories at 9 calories per gram. Carbohydrate is what remains, at 4 calories per gram.",
      inputs: "Sex, age, height, weight, activity level and goal.",
      excludes:
        "It does not account for food preferences, medical conditions, medications, or how calories are spread across meals.",
    },
    table: {
      title: `Same person (man, 30, ${ftin(A.inch)}, ${A.lb} lb, sedentary), three goals`,
      head: ["Goal", "Calories", "Protein", "Fat", "Carbohydrate"],
      rows: [mMaintain, mGain, mLose].map((r) => [
        r.goal === "maintain" ? "Maintain" : r.goal === "gain" ? "Gain" : "Lose",
        n(r.cals),
        `${r.proteinG} g`,
        `${r.fatG} g`,
        `${r.carbG} g`,
      ]),
    },
    followups: [
      {
        q: "Do the same calories always give the same macros?",
        a: `No. At ${n(tA.sedentary)} calories and ${A.lb} lb, a maintain goal gives ${same("maintain").proteinG} g protein and ${same("maintain").carbG} g carbohydrate, while a lose goal gives ${same("lose").proteinG} g protein and ${same("lose").carbG} g carbohydrate. Fat stays at ${same("maintain").fatG} g because it is a fixed 28% of calories, so carbohydrate absorbs the difference.`,
      },
      {
        q: "How does the split differ for general maintenance and a general muscle goal?",
        a: `With the gain goal the calculator adds 300 calories and uses 0.82 g protein per pound (1.8 g per kg). For the same man that is ${n(mGain.cals)} calories, ${mGain.proteinG} g protein, ${mGain.fatG} g fat and ${mGain.carbG} g carbohydrate, compared with ${n(mMaintain.cals)} calories, ${mMaintain.proteinG} g protein, ${mMaintain.fatG} g fat and ${mMaintain.carbG} g carbohydrate at maintenance.`,
      },
      {
        q: "How is the carbohydrate number calculated?",
        a: `Protein and fat are set first, and carbohydrate fills the remaining calories. At ${n(mMaintain.cals)} calories on a maintain goal, ${mMaintain.proteinG} g protein is ${n(mMaintain.proteinG * 4)} calories and fat is about ${n(Math.round(mMaintain.cals * 0.28))} calories (28%), leaving about ${n(Math.round(mMaintain.cals - mMaintain.proteinG * 4 - mMaintain.cals * 0.28))} calories, or ${mMaintain.carbG} g, for carbohydrate.`,
      },
    ],
    limits: LIMITS,
    next: {
      name: "Protein Calculator",
      href: "/tools/protein-calculator",
      line: "Check the protein target for your weight and goal on its own.",
    },
  },

  protein: {
    answer: `For a ${A.lb} lb adult (about 80 kg), the estimated daily protein target is ${pt(A.lb, "maintain")} g for maintain, ${pt(A.lb, "gain")} g for build muscle and ${pt(A.lb, "lose")} g for lose fat. The calculator uses weight and goal only.`,
    method: {
      equation:
        "Protein target in grams per day = body weight in pounds × about 0.73 for maintain, × 0.82 for build muscle or × 1.0 for lose fat, rounded to the nearest gram. Exactly, that is 1.6, 1.8 or 2.2 grams per kilogram, and the calculator accepts either unit.",
      inputs: "Weight and goal.",
      excludes:
        "It does not use age, sex or activity level, and it does not account for medical conditions, medications or food preferences.",
    },
    table: {
      title: "Estimated protein target by weight and goal",
      head: ["Weight", "Maintain", "Build muscle", "Lose fat"],
      rows: [130, 150, 170, 190].map((w) => [
        `${w} lb`,
        `${pt(w, "maintain")} g`,
        `${pt(w, "gain")} g`,
        `${pt(w, "lose")} g`,
      ]),
    },
    followups: [
      {
        q: "Do two people at the same weight get the same protein target?",
        a: `Yes, if they choose the same goal, because this calculator uses weight and goal only. At ${A.lb} lb it gives ${pt(A.lb, "maintain")} g for maintain, ${pt(A.lb, "gain")} g for build muscle and ${pt(A.lb, "lose")} g for lose fat, a spread of ${pt(A.lb, "lose") - pt(A.lb, "maintain")} g between the lowest and highest goal.`,
      },
      {
        q: "Why can protein needs change with activity?",
        a: "General guidance often varies protein with training and activity, but this calculator does not ask for activity, so it does not change the result. Treat the number as a general starting estimate, and talk to a healthcare professional or registered dietitian if you train heavily or have a medical condition.",
      },
      {
        q: "How much does each extra 10 pounds change the target?",
        a: `The factors are about 0.73, 0.82 and 1.0 grams per pound of body weight (1.6, 1.8 and 2.2 per kilogram), so ten extra pounds adds about ${pt(10, "maintain")}, ${pt(10, "gain")} or ${pt(10, "lose")} grams depending on the goal.`,
      },
    ],
    limits: LIMITS,
    next: {
      name: "BMI Calculator",
      href: "/tools/bmi-calculator",
      line: "See your height-to-weight ratio for context.",
    },
  },

  bmi: {
    answer: `For a person ${ftin(A.inch)} tall and ${A.lb} lb (about 180 cm, 80 kg), BMI is ${bmiBase}, which the calculator labels "${bmiCategory(bmiBase).label}" (18.5 to under 25). BMI uses only height and weight, so it cannot tell muscle from fat.`,
    method: {
      equation:
        'BMI = 703 × weight in pounds ÷ (height in inches)², rounded to one decimal. The metric version is weight in kg ÷ (height in metres)², and the calculator accepts either unit. It labels under 18.5 as "Underweight", 18.5 to under 25 as "Healthy range", 25 to under 30 as "Above healthy range", and 30 or more as "Well above healthy range".',
      inputs: "Height and weight.",
      excludes:
        "It does not include age, sex, muscle mass, body fat, where fat is stored, or medical conditions.",
    },
    table: {
      title: "Close to the same BMI at four different heights",
      head: ["Height", "Weight", "BMI", "Label"],
      rows: bmiRows,
    },
    followups: [
      {
        q: "Why can the same BMI look different on different people?",
        a: `BMI divides weight by height squared, so it treats all weight the same. A ${ftin(A.inch)}, ${A.lb} lb person has a BMI of ${bmiBase} whether the weight is mostly muscle or mostly fat, and the number alone does not show which.`,
      },
      {
        q: "What does BMI not measure?",
        a: "It does not measure body fat, muscle, bone density, where fat is stored, age or sex differences, or any health condition. It is a ratio of height and weight, not a diagnosis.",
      },
      {
        q: "How much does BMI change for each 10 pounds?",
        a: `At ${ftin(A.inch)}, each 10 pounds changes BMI by about 1.4. Going from ${A.lb} lb to ${A.lb + 10} lb moves BMI from ${bmiBase} to ${lbPerTen}, which moves the label from "${bmiCategory(bmiBase).label}" to "${bmiCategory(lbPerTen).label}".`,
      },
    ],
    limits: LIMITS,
    next: {
      name: "Ideal Weight Calculator",
      href: "/tools/ideal-weight-calculator",
      line: "Compare a formula-based weight reference for your height.",
    },
  },

  "ideal-weight": {
    answer: `For a man ${ftin(A.inch)} tall, the Devine formula gives about ${devineLb("male", A.inch)} lb; for a woman ${ftin(B.inch)} tall, about ${devineLb("female", B.inch)} lb. At those heights the weight span at BMI 18.5 to 24.9 is ${spanLb(A.inch)} and ${spanLb(B.inch)}.`,
    method: {
      equation:
        "Devine formula: for men, about 110 lb plus about 5 lb for each inch of height over 5 feet (60 inches); for women, about 100 lb plus about 5 lb for each inch over 5 feet. Exactly, that is 50 kg or 45.5 kg plus 2.3 kg per inch. The calculator shows the result as a whole number in the unit you choose.",
      inputs: "Sex and height.",
      excludes:
        "It does not use age, current weight, muscle mass, body frame or medical conditions.",
    },
    table: {
      title: "Devine result compared with the BMI 18.5 to 24.9 weight span",
      head: ["Height", "Devine, men", "Devine, women", "Weight at BMI 18.5 to 24.9"],
      rows: idealRows,
    },
    followups: [
      {
        q: "Why is ideal weight a range and not one number?",
        a: `A formula returns one value for a height, but a wide span of weights sits inside the BMI "Healthy range" band. At ${ftin(67)} that span is ${spanLb(67)}, while the Devine result is ${devineLb("male", 67)} lb for men and ${devineLb("female", 67)} lb for women.`,
      },
      {
        q: "What affects the ideal weight range?",
        a: "Height is the only body measurement in the Devine formula, with a different starting point for men (about 110 lb) and women (about 100 lb). Age, muscle, body frame and health conditions are ignored, so read the result as a reference point rather than a target.",
      },
      {
        q: "How much does an extra inch of height change the result?",
        a: `Each inch over 5 feet adds about 5 lb (2.3 kg) to the Devine result. For men, going from ${ftin(67)} to ${ftin(71)}, 4 inches taller, moves the result from ${devineLb("male", 67)} lb to ${devineLb("male", 71)} lb.`,
      },
    ],
    limits: LIMITS,
    next: {
      name: "Calorie Calculator",
      href: "/tools/calorie-calculator",
      line: "Estimate your daily calories from your own numbers.",
    },
  },
}
