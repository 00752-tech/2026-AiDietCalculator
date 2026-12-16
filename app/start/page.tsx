import type { Metadata } from "next"
import { MicroQuiz } from "@/components/landing/micro-quiz"
import { StartMap } from "@/components/tools/start-map"
import { generateBreadcrumbSchema } from "@/lib/breadcrumb-schema"
import { itemListSchema, webPageSchema } from "@/lib/schema"

export const metadata: Metadata = {
  alternates: { canonical: '/start' },
  title: "Quick Start: 3 Questions | AI Diet Calculator",
  description: "Answer three quick questions, then get your estimated calorie, protein and BMR numbers with our free calculator.",
}

const startSchema = [
  webPageSchema({
    path: "/start",
    name: "Quick Start: 3 Questions",
    description:
      "Answer three quick questions, then use the free calculators in order: BMR, calories, macros, protein, BMI and ideal weight.",
    type: "CollectionPage",
    extra: { mainEntity: itemListSchema(["bmr", "calorie", "macro", "protein", "bmi", "ideal-weight"]) },
  }),
  generateBreadcrumbSchema([
    { name: "Home", url: "https://aidietcalculator.com" },
    { name: "Quick Start", url: "https://aidietcalculator.com/start" },
  ]),
]

export default function StartQuizPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4 py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(startSchema) }} />
      <div className="mx-auto w-full max-w-xl">
        <div className="mb-10 text-center">
          <h1 className="mb-4 font-serif text-3xl font-light leading-tight text-foreground md:text-4xl">
            Quick Start
          </h1>
          <p className="text-base text-secondary">
            Answer 3 quick questions, then head to the calculator for your estimated calorie and protein numbers.
          </p>
        </div>
        <MicroQuiz />
        <StartMap />
      </div>
    </main>
  )
}
