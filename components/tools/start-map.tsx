import Link from "next/link"

const link = "text-[#0E7C7B] underline underline-offset-4"

const STEPS = [
  {
    title: "BMR, your body at rest",
    answers: "How many calories your body is estimated to use at rest.",
    needs: "Sex, age, height and weight.",
    links: [{ name: "BMR Calculator", href: "/tools/bmr-calculator" }],
  },
  {
    title: "Calorie, your maintenance with activity",
    answers: "How many calories you are estimated to use per day with your activity, and a calorie target for your goal.",
    needs: "Sex, age, height, weight, activity level and goal.",
    links: [{ name: "Calorie Calculator", href: "/tools/calorie-calculator" }],
  },
  {
    title: "Macro, how those calories split",
    answers: "How many grams of protein, fat and carbohydrate make up that calorie target.",
    needs: "The same six inputs as the Calorie Calculator.",
    links: [{ name: "Macro Calculator", href: "/tools/macro-calculator" }],
  },
  {
    title: "Protein, your protein target for your goal",
    answers: "How many grams of protein per day match your weight and goal.",
    needs: "Weight and goal.",
    links: [{ name: "Protein Calculator", href: "/tools/protein-calculator" }],
  },
  {
    title: "BMI and Ideal Weight, for context",
    answers: "Your height-to-weight ratio, and a formula-based weight reference for your height.",
    needs: "Height and weight for BMI; sex and height for Ideal Weight.",
    links: [
      { name: "BMI Calculator", href: "/tools/bmi-calculator" },
      { name: "Ideal Weight Calculator", href: "/tools/ideal-weight-calculator" },
    ],
  },
]

export function StartMap() {
  return (
    <div className="mt-16 space-y-10 text-base leading-relaxed text-secondary">
      <section className="space-y-4">
        <h2 className="font-serif text-2xl text-foreground">Which calculator should you use first?</h2>
        <p>Use the calculators in this order. Each one builds on the one before it, and every result is an estimate.</p>
        <ol className="space-y-5">
          {STEPS.map((s, i) => (
            <li key={s.title} className="space-y-1">
              <h3 className="font-medium text-foreground">
                {i + 1}. {s.title}
              </h3>
              <p>{s.answers}</p>
              <p>
                <span className="font-medium text-foreground">You need:</span> {s.needs}
              </p>
              <p>
                {s.links.map((l, j) => (
                  <span key={l.href}>
                    {j > 0 && " · "}
                    <Link href={l.href} className={link}>
                      {l.name}
                    </Link>
                  </span>
                ))}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-foreground">After you have your numbers, what to check next</h2>
        <ul className="list-disc space-y-2 pl-6">
          <li>
            Run the{" "}
            <Link href="/tools/calorie-calculator" className={link}>
              Calorie Calculator
            </Link>{" "}
            again at a different activity level to see how far the estimate moves.
          </li>
          <li>
            Compare the protein in the{" "}
            <Link href="/tools/macro-calculator" className={link}>
              Macro Calculator
            </Link>{" "}
            with the{" "}
            <Link href="/tools/protein-calculator" className={link}>
              Protein Calculator
            </Link>
            . They use the same per-kilogram factors, so they match when weight and goal match.
          </li>
          <li>
            Read{" "}
            <Link href="/tools/bmi-calculator" className={link}>
              BMI
            </Link>{" "}
            and{" "}
            <Link href="/tools/ideal-weight-calculator" className={link}>
              Ideal Weight
            </Link>{" "}
            as context only. They use height and weight, not body composition.
          </li>
          <li>Take your numbers to a healthcare professional before making personal decisions.</li>
        </ul>
        <p className="text-xs">
          General information only, not medical advice. Talk to a healthcare professional for personal decisions.
        </p>
      </section>
    </div>
  )
}
