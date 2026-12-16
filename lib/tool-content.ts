// Page content for the six calculator pages.
// Every number below is computed from lib/calculators.ts, so the text can never drift from the tools.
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
} from "@/lib/calculators"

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
const kg = (x: number) => String(Math.round(x))

// Two reference profiles. The calorie and BMR pages use the same two people as the short videos.
const A = { sex: "male", age: 30, h: 180, w: 80 } as const
const B = { sex: "female", age: 50, h: 160, w: 80 } as const
const bmrA = bmr(A.sex, A.w, A.h, A.age)
const bmrB = bmr(B.sex, B.w, B.h, B.age)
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

// Macro examples: the same person (Person A, sedentary) under each goal, exactly as the macro calculator computes them.
const goalRow = (goal: "maintain" | "gain" | "lose") => {
  const cals = calorieTarget(tA.sedentary, goal)
  return { goal, cals, ...macroSplit(cals, A.w, goal) }
}
const mMaintain = goalRow("maintain")
const mGain = goalRow("gain")
const mLose = goalRow("lose")
// Same calories, different goal: isolates the effect of the protein factor.
const same = (goal: "maintain" | "gain" | "lose") => macroSplit(tA.sedentary, A.w, goal)

// BMI: same BMI at different heights.
const bmiRows = [
  [160, 63.2],
  [170, 71.4],
  [180, 80],
  [190, 89.2],
].map(([h, w]) => [`${h} cm`, `${w} kg`, String(bmi(w, h)), bmiCategory(bmi(w, h)).label])
const bmiBase = bmi(80, 180)

// Ideal weight: Devine result vs the weight span at BMI 18.5 to 24.9, per height.
const span = (h: number) => {
  const m2 = (h / 100) ** 2
  return `${(Math.round(18.5 * m2 * 10) / 10).toFixed(1)} to ${(Math.round(24.9 * m2 * 10) / 10).toFixed(1)} kg`
}
const idealRows = [160, 170, 180, 190].map((h) => [
  `${h} cm`,
  `${kg(idealWeightKg("male", h))} kg`,
  `${kg(idealWeightKg("female", h))} kg`,
  span(h),
])

export const TOOL_CONTENT: Record<ToolSlug, ToolContentData> = {
  calorie: {
    answer: `For a 30-year-old man, 180 cm, 80 kg, with a sedentary routine, estimated maintenance is about ${n(tA.sedentary)} calories a day. A 50-year-old woman at the same 80 kg, 160 cm and sedentary comes out near ${n(tB.sedentary)}, so weight alone does not set the number.`,
    method: {
      equation: `Mifflin-St Jeor estimates your resting calories (BMR): 10 × weight in kg + 6.25 × height in cm − 5 × age, then +5 for men or −161 for women. That number is multiplied by an activity factor: 1.2 sedentary, 1.375 light, 1.55 moderate, 1.725 very active. A lose goal subtracts 500 calories but will not set a target below 1,200 calories, or below maintenance when maintenance is already under 1,200. A gain goal adds 300 calories.`,
      inputs: "Sex, age, height, weight, activity level and goal.",
      excludes:
        "It does not include body composition (muscle versus fat), medical conditions, medications, pregnancy, or day-to-day changes in how much you move.",
    },
    table: {
      title: "Same weight (80 kg), different profile and activity",
      head: ["Profile", "Resting (BMR)", "Activity", "Maintenance"],
      rows: [
        ["Man, 30, 180 cm", n(bmrA), "Sedentary", n(tA.sedentary)],
        ["Man, 30, 180 cm", n(bmrA), "Light", n(tA.light)],
        ["Man, 30, 180 cm", n(bmrA), "Moderate", n(tA.moderate)],
        ["Woman, 50, 160 cm", n(bmrB), "Sedentary", n(tB.sedentary)],
        ["Woman, 50, 160 cm", n(bmrB), "Light", n(tB.light)],
        ["Woman, 50, 160 cm", n(bmrB), "Moderate", n(tB.moderate)],
      ],
    },
    followups: [
      {
        q: "Do two people at the same weight burn the same calories?",
        a: `No. At 80 kg and a sedentary routine, the 30-year-old man above is estimated at ${n(tA.sedentary)} calories and the 50-year-old woman at ${n(tB.sedentary)}, a gap of ${n(gap)} calories. Age, height and sex all enter the equation alongside weight.`,
      },
      {
        q: "How close can you guess your own maintenance calories?",
        a: `Guesses based on weight alone can miss, because the estimate also depends on age, height, sex and activity. Two 80 kg adults land ${n(gap)} calories apart at the same activity level. Enter your own numbers above, then compare the result with your guess.`,
      },
      {
        q: "Is maintenance one number or a range?",
        a: `The calculator shows one figure, but it is an estimate. Change only the activity level for the same 80 kg man and the result moves from ${n(tA.sedentary)} to ${n(tA.light)} to ${n(tA.moderate)}. Real maintenance also shifts with how much you move on a given day, so treat the result as a starting point inside a range.`,
      },
      {
        q: "What changes the calorie estimate the most?",
        a: `Within the equation, sex shifts resting calories by 166, each 10 kg of weight by 100, each 10 cm of height by 62.5, and each 10 years of age by 50. The activity setting multiplies the total: for the same man, sedentary is ${n(tA.sedentary)} and very active is ${n(tA.very)}.`,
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
    answer: `For a 30-year-old man, 180 cm, 80 kg, estimated BMR is about ${n(bmrA)} calories a day, the energy the body is estimated to use at rest. A 50-year-old woman at the same 80 kg and 160 cm comes out near ${n(bmrB)}.`,
    method: {
      equation:
        "Mifflin-St Jeor: 10 × weight in kg + 6.25 × height in cm − 5 × age, then +5 for men or −161 for women. The result is rounded to the nearest calorie.",
      inputs: "Sex, age, height and weight.",
      excludes:
        "It does not include activity (the Calorie Calculator adds that), muscle versus fat, medical conditions or medications.",
    },
    table: {
      title: "One change at a time from a 30-year-old man, 180 cm, 80 kg",
      head: ["Change", "Profile", "BMR", "Difference"],
      rows: [
        ["Baseline", "Man, 30, 180 cm, 80 kg", n(bmrA), "—"],
        ["10 years older", "Man, 40, 180 cm, 80 kg", n(bmr("male", 80, 180, 40)), String(bmr("male", 80, 180, 40) - bmrA)],
        ["10 cm taller", "Man, 30, 190 cm, 80 kg", n(bmr("male", 80, 190, 30)), `+${bmr("male", 80, 190, 30) - bmrA}`],
        ["10 kg heavier", "Man, 30, 180 cm, 90 kg", n(bmr("male", 90, 180, 30)), `+${bmr("male", 90, 180, 30) - bmrA}`],
        ["Female instead", "Woman, 30, 180 cm, 80 kg", n(bmr("female", 80, 180, 30)), String(bmr("female", 80, 180, 30) - bmrA)],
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
        a: `In the equation each extra year of age lowers the estimate by 5 calories and each extra kilogram raises it by 10. Ten years older moves the man above from ${n(bmrA)} to ${n(bmr("male", 80, 180, 40))}; ten kilograms heavier moves him to ${n(bmr("male", 90, 180, 30))}.`,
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
    answer: `For a 30-year-old man, 180 cm, 80 kg, sedentary, with a maintain goal, the estimated target is ${n(mMaintain.cals)} calories: ${mMaintain.proteinG} g protein, ${mMaintain.fatG} g fat and ${mMaintain.carbG} g carbohydrate. A different goal changes both the calories and the protein, as the table shows.`,
    method: {
      equation:
        "Calories are estimated the same way as in the Calorie Calculator (Mifflin-St Jeor times an activity factor, adjusted for your goal). Protein is weight in kg × 1.6 for maintain, 1.8 for gain or 2.2 for lose. Fat is 28% of calories at 9 calories per gram. Carbohydrate is what remains, at 4 calories per gram.",
      inputs: "Sex, age, height, weight, activity level and goal.",
      excludes:
        "It does not account for food preferences, medical conditions, medications, or how calories are spread across meals.",
    },
    table: {
      title: "Same person (man, 30, 180 cm, 80 kg, sedentary), three goals",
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
        a: `No. At ${n(tA.sedentary)} calories and 80 kg, a maintain goal gives ${same("maintain").proteinG} g protein and ${same("maintain").carbG} g carbohydrate, while a lose goal gives ${same("lose").proteinG} g protein and ${same("lose").carbG} g carbohydrate. Fat stays at ${same("maintain").fatG} g because it is a fixed 28% of calories, so carbohydrate absorbs the difference.`,
      },
      {
        q: "How does the split differ for general maintenance and a general muscle goal?",
        a: `With the gain goal the calculator adds 300 calories and uses 1.8 g protein per kg. For the same man that is ${n(mGain.cals)} calories, ${mGain.proteinG} g protein, ${mGain.fatG} g fat and ${mGain.carbG} g carbohydrate, compared with ${n(mMaintain.cals)} calories, ${mMaintain.proteinG} g protein, ${mMaintain.fatG} g fat and ${mMaintain.carbG} g carbohydrate at maintenance.`,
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
    answer: `For an 80 kg adult, the estimated daily protein target is ${proteinTarget(80, "maintain")} g for maintain, ${proteinTarget(80, "gain")} g for build muscle and ${proteinTarget(80, "lose")} g for lose fat. The calculator uses weight and goal only.`,
    method: {
      equation:
        "Protein target in grams per day = body weight in kg × 1.6 for maintain, × 1.8 for build muscle or × 2.2 for lose fat, rounded to the nearest gram.",
      inputs: "Weight and goal.",
      excludes:
        "It does not use age, sex or activity level, and it does not account for medical conditions, medications or food preferences.",
    },
    table: {
      title: "Estimated protein target by weight and goal",
      head: ["Weight", "Maintain", "Build muscle", "Lose fat"],
      rows: [60, 70, 80, 90].map((w) => [
        `${w} kg`,
        `${proteinTarget(w, "maintain")} g`,
        `${proteinTarget(w, "gain")} g`,
        `${proteinTarget(w, "lose")} g`,
      ]),
    },
    followups: [
      {
        q: "Do two people at the same weight get the same protein target?",
        a: `Yes, if they choose the same goal, because this calculator uses weight and goal only. At 80 kg it gives ${proteinTarget(80, "maintain")} g for maintain, ${proteinTarget(80, "gain")} g for build muscle and ${proteinTarget(80, "lose")} g for lose fat, a spread of ${proteinTarget(80, "lose") - proteinTarget(80, "maintain")} g between the lowest and highest goal.`,
      },
      {
        q: "Why can protein needs change with activity?",
        a: "General guidance often varies protein with training and activity, but this calculator does not ask for activity, so it does not change the result. Treat the number as a general starting estimate, and talk to a healthcare professional or registered dietitian if you train heavily or have a medical condition.",
      },
      {
        q: "How much does each extra 10 kg change the target?",
        a: `The factors are 1.6, 1.8 and 2.2 grams per kilogram of body weight, so ten extra kilograms adds ${proteinTarget(10, "maintain")}, ${proteinTarget(10, "gain")} or ${proteinTarget(10, "lose")} grams depending on the goal.`,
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
    answer: `For a person 180 cm tall and 80 kg, BMI is ${bmiBase}, which the calculator labels "${bmiCategory(bmiBase).label}" (18.5 to under 25). BMI uses only height and weight, so it cannot tell muscle from fat.`,
    method: {
      equation:
        'BMI = weight in kg ÷ (height in metres)², rounded to one decimal. The calculator labels under 18.5 as "Underweight", 18.5 to under 25 as "Healthy range", 25 to under 30 as "Above healthy range", and 30 or more as "Well above healthy range".',
      inputs: "Height and weight.",
      excludes:
        "It does not include age, sex, muscle mass, body fat, where fat is stored, or medical conditions.",
    },
    table: {
      title: "Same BMI, different heights and weights",
      head: ["Height", "Weight", "BMI", "Label"],
      rows: bmiRows,
    },
    followups: [
      {
        q: "Why can the same BMI look different on different people?",
        a: `BMI divides weight by height squared, so it treats all weight the same. A 180 cm, 80 kg person has a BMI of ${bmiBase} whether the weight is mostly muscle or mostly fat, and the number alone does not show which.`,
      },
      {
        q: "What does BMI not measure?",
        a: "It does not measure body fat, muscle, bone density, where fat is stored, age or sex differences, or any health condition. It is a ratio of height and weight, not a diagnosis.",
      },
      {
        q: "How much does BMI change for each kilogram?",
        a: `At 180 cm, each kilogram changes BMI by about 0.3. Going from 80 kg to 85 kg moves BMI from ${bmiBase} to ${bmi(85, 180)}, which moves the label from "${bmiCategory(bmiBase).label}" to "${bmiCategory(bmi(85, 180)).label}".`,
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
    answer: `For a man 180 cm tall, the Devine formula gives about ${kg(idealWeightKg("male", 180))} kg; for a woman 160 cm tall, about ${kg(idealWeightKg("female", 160))} kg. At those heights the weight span at BMI 18.5 to 24.9 is ${span(180)} and ${span(160)}.`,
    method: {
      equation:
        "Devine formula: for men, 50 kg + 2.3 kg for each inch of height over 5 feet (60 inches); for women, 45.5 kg + 2.3 kg for each inch over 5 feet. The calculator shows the result as a whole number in the unit you choose.",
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
        a: `A formula returns one value for a height, but a wide span of weights sits inside the BMI "Healthy range" band. At 170 cm that span is ${span(170)}, while the Devine result is ${kg(idealWeightKg("male", 170))} kg for men and ${kg(idealWeightKg("female", 170))} kg for women.`,
      },
      {
        q: "What affects the ideal weight range?",
        a: "Height is the only body measurement in the Devine formula, with a different starting point for men (50 kg) and women (45.5 kg). Age, muscle, body frame and health conditions are ignored, so read the result as a reference point rather than a target.",
      },
      {
        q: "How much does an extra inch of height change the result?",
        a: `Each inch over 5 feet adds 2.3 kg (about 5 lb) to the Devine result. For men, going from 170 cm to 180 cm, about 4 inches taller, moves the result from ${kg(idealWeightKg("male", 170))} kg to ${kg(idealWeightKg("male", 180))} kg.`,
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
