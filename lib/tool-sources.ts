// Published sources and honest notes for each calculator page (rendered by components/tools/tool-content.tsx).
// Only cite what the formula actually comes from; say plainly which numbers are this site's own planning conventions.

import type { ToolSlug } from "@/lib/tool-content"

export interface ToolSource {
  short: string
  cite: string
  href: string
}

export interface ToolSources {
  sources: ToolSource[]
  notes: string[]
}

const MIFFLIN: ToolSource = {
  short: "Mifflin and colleagues, 1990",
  cite: "Mifflin MD, St Jeor ST, Hill LA, Scott BJ, Daugherty SA, Koh YO. A new predictive equation for resting energy expenditure in healthy individuals. Am J Clin Nutr. 1990;51(2):241-247.",
  href: "https://doi.org/10.1093/ajcn/51.2.241",
}

const MORTON: ToolSource = {
  short: "Morton and colleagues, 2018",
  cite: "Morton RW, et al. A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults. Br J Sports Med. 2018;52(6):376-384.",
  href: "https://doi.org/10.1136/bjsports-2017-097608",
}

const DEVINE: ToolSource = {
  short: "Devine, 1974",
  cite: "McCarron MM, Devine BJ. Clinical pharmacy: case studies. Case number 25: gentamicin therapy. Drug Intell Clin Pharm. 1974;8(11):650-655.",
  href: "https://journals.sagepub.com/doi/10.1177/106002807400801104",
}

const NIDDK: ToolSource = {
  short: "NIDDK adult BMI categories",
  cite: "National Institute of Diabetes and Digestive and Kidney Diseases. Definition and facts for adult overweight and obesity (BMI categories for adults age 20 and older).",
  href: "https://niddk.nih.gov/health-information/weight-management/adult-overweight-obesity/definition-facts",
}

export const TOOL_SOURCES: Record<ToolSlug, ToolSources> = {
  calorie: {
    sources: [MIFFLIN],
    notes: [
      "The Mifflin-St Jeor paper estimates resting energy expenditure only. The activity factors (1.2 to 1.725), the 500 calorie reduction when losing weight, the 300 calorie addition when gaining and the 1,200 calorie floor are planning conventions used on this site. They are not results from that paper and not recommendations for any individual.",
    ],
  },
  bmr: {
    sources: [MIFFLIN],
    notes: [
      "The equation was derived from 498 healthy adults aged 19 to 78, with resting energy measured by indirect calorimetry. It can sit above or below the true value for any one person, and it may fit poorly outside that group.",
    ],
  },
  macro: {
    sources: [MIFFLIN, MORTON],
    notes: [
      "Calories come from the Mifflin-St Jeor equation. The fat share (28% of calories) is this site's own planning assumption, and carbohydrate is simply what remains.",
      "Morton and colleagues found that, in studies of resistance training with protein supplementation, intakes above about 1.6 g per kg per day added no further fat-free mass gain. The 1.8 and 2.2 g per kg factors used here are higher planning conventions, not findings from that paper.",
    ],
  },
  protein: {
    sources: [MORTON],
    notes: [
      "Morton and colleagues found that, in studies of resistance training with protein supplementation, intakes above about 1.6 g per kg per day added no further fat-free mass gain. The 1.8 and 2.2 g per kg factors on this page are higher planning conventions, not findings from that paper.",
    ],
  },
  bmi: {
    sources: [NIDDK],
    notes: [
      "This page uses the same cut-offs at 18.5, 25 and 30, with its own wording for the categories. BMI is a screening number. It does not measure body fat directly and it is not a diagnosis.",
    ],
  },
  "ideal-weight": {
    sources: [DEVINE],
    notes: [
      "The Devine formula was published to help estimate drug dosing weights, not as a health target. Treat the result as a reference number only.",
    ],
  },
}
