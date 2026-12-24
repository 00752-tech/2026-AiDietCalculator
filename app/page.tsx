
import type { Metadata } from "next"
import Link from "next/link"
import { webPageSchema } from "@/lib/schema"
import { DiagnosticTool } from "@/components/landing/diagnostic-tool"
import { ResourceLibrary } from "@/components/landing/resource-library"
import { VideoLightbox } from "@/components/landing/video-lightbox"
import { SHOW_STEPH, StephGuide } from "@/components/landing/steph-guide"

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  title: "AI Diet Calculator — Free Calorie, BMR & Macro Calculator",
  description:
    "Free AI diet calculator using the Mifflin-St Jeor equation. Get daily calories, BMR, macros, protein, BMI and ideal weight in seconds. No sign-up.",
}

const baseUrl =
  process.env.NEXT_PUBLIC_BASE_URL || "https://aidietcalculator.com"

const AFFILIATE_OFFER_URL = `${baseUrl}/go/gluco6?src=home_offer`

const jsonLd = [
  webPageSchema({
    path: "/",
    name: "AI Diet Calculator: Free Calorie, Macro and Protein Calculators",
    description:
      "Free calculators for your daily calories, BMR, BMI, protein and macros. Results are estimates, for general information only.",
  }),
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Why Accurate Calorie Tracking Is Only Part of the Equation",
    description:
      "A short video on why calorie and macro targets are only part of the picture.",
    thumbnailUrl: [`${baseUrl}/video-thumbnail.jpeg`],
    uploadDate: "2026-08-29T00:00:00Z",
    embedUrl: "https://player.vimeo.com/video/1241017019",
  },
  {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: "Meet Gluco6: Ingredients and Product Details",
    description:
      "A short product showcase of Gluco6, with its featured ingredients and product details.",
    thumbnailUrl: [`${baseUrl}/video-thumbnail-2.jpg`],
    uploadDate: "2026-10-30T00:00:00Z",
    embedUrl: "https://player.vimeo.com/video/1241398244",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "AI Diet Calculator",
    url: baseUrl,
    applicationCategory: "HealthApplication",
    operatingSystem: "Web",
    description:
      "Calculate your daily calorie needs, BMI, protein intake, and macros instantly.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  },
]

const METABOLIC_COMPOUNDS = [
  {
    name: "Sukre",
    tag: "Featured Formula Ingredient",
    badgeColor: "bg-amber-100 text-amber-700 border-amber-200",
    description:
      "A prebiotic fiber ingredient (L-arabinose) listed in the Gluco6 proprietary blend. The label gives the blend as 525 mg per capsule but does not list the amount of each ingredient in it.",
    target: "Part of the 525 mg proprietary blend",
  },
  {
    name: "TeaCrine",
    tag: "Branded Ingredient",
    badgeColor: "bg-purple-100 text-purple-700 border-purple-200",
    description:
      "A branded form of theacrine, listed in the Gluco6 proprietary blend. The label does not list its individual amount.",
    target: "Part of the 525 mg proprietary blend",
  },
  {
    name: "Gymnema Sylvestre",
    tag: "Botanical Ingredient",
    badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
    description:
      "Gymnema sylvestre leaf, listed in the Gluco6 proprietary blend. The label does not list its individual amount.",
    target: "Part of the 525 mg proprietary blend",
  },
  {
    name: "Chromium",
    tag: "Trace Mineral",
    badgeColor: "bg-emerald-100 text-emerald-700 border-emerald-200",
    description:
      "Listed on its own on the label as chromium (as chromium niacinate), 1 mg per capsule.",
    target: "1 mg per capsule, listed separately",
  },
]

export default function HomePage() {
  return (
    <main className="min-h-screen bg-background scroll-smooth">
      {/* Search Engine Schema Injection */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Diagnostic Section */}
      <section id="diagnostic" className="bg-background px-4 py-12 md:py-20">
        <div
          className={
            SHOW_STEPH
              ? "mx-auto grid max-w-2xl grid-cols-1 lg:max-w-none lg:grid-cols-[42rem_17.5rem] lg:justify-center lg:gap-x-10 xl:grid-cols-[42rem_22.5rem]"
              : "mx-auto max-w-2xl"
          }
        >
          <div className="mb-12 text-center lg:col-start-1 lg:min-w-0">
            <h1 className="mb-4 font-serif text-4xl font-light leading-tight text-[#0E7C7B] md:text-5xl">
              Free AI Diet Calculator
            </h1>
            <p className="text-lg text-[#0F1B2A]/70">
              Real numbers for your body. Built on the Mifflin-St Jeor
              equation, a widely used method for estimating resting energy
              expenditure.
            </p>
            <p className="mt-4 text-base text-[#0F1B2A]/70">
              Free, no sign-up: six calculators estimate your calories, BMR, macros, protein, BMI and ideal
              weight from your own numbers. Results are estimates for general information only.
            </p>
          </div>

          <StephGuide />

          <DiagnosticTool />

          {/* Original Educational VSL */}
          <div className="mt-10">
            <VideoLightbox
              vimeoId="1241017019"
              vimeoHash="6d3c8473df"
              thumbnailSrc="/video-thumbnail.jpeg"
              thumbnailAlt="Watch: why accurate calorie tracking is only part of the equation"
            />
          </div>
        </div>
      </section>

      {/* Free calculators */}
      <section id="calculators" className="bg-background px-4 py-12 md:py-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-3xl font-normal text-[#0E7C7B]">Free calculators</h2>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            Each one is free, shows its method, and works from your own numbers.
          </p>
          <ul className="mt-6 space-y-4">
            {[
              ["BMR Calculator", "/tools/bmr-calculator", "Find the calories your body is estimated to use at rest, using the Mifflin-St Jeor equation."],
              ["Calorie Calculator", "/tools/calorie-calculator", "Estimate your daily maintenance calories from your activity level, plus a target for losing, maintaining or gaining weight."],
              ["Macro Calculator", "/tools/macro-calculator", "Turn your calorie target into daily grams of protein, fat and carbohydrate."],
              ["Protein Calculator", "/tools/protein-calculator", "Get a daily protein estimate from your weight and goal."],
              ["BMI Calculator", "/tools/bmi-calculator", "Check your height-to-weight ratio (BMI) for general context, not a diagnosis."],
              ["Ideal Weight Calculator", "/tools/ideal-weight-calculator", "See formula-based reference weights for your height, such as the Devine formula."],
            ].map(([name, href, line]) => (
              <li key={href}>
                <Link href={href} className="font-medium text-[#0E7C7B] underline underline-offset-4">
                  {name}
                </Link>
                <span className="text-slate-600"> — {line}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-slate-600 md:text-base">
            Not sure where to begin?{" "}
            <Link href="/start" className="font-medium text-[#0E7C7B] underline underline-offset-4">
              Start here
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Metabolic Compounds & Mechanisms */}
      <section className="bg-slate-50 px-4 py-16 border-y border-slate-200/60">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <h2 className="font-serif text-3xl font-normal text-[#0E7C7B]">
              Ingredients Featured in Gluco6
            </h2>

            <p className="mt-3 text-sm md:text-base text-slate-600">
              Gluco6 is a dietary supplement, not a prescription medication
              or a substitute for medical care. The cards below describe
              ingredients listed on the Gluco6 label and give general
              information only, not promises of specific health outcomes.
              The label advises against use by anyone under 18 or who is
              pregnant or nursing, and recommends consulting a physician
              first if you take medication or have a medical condition.
            </p>

            {/* Micro Affiliate Disclaimer */}
            <p className="mt-3 text-xs leading-normal text-slate-600">
              <span className="font-semibold uppercase tracking-wider text-slate-700">
                Affiliate Disclosure:
              </span>{" "}
              Content is for educational purposes. We may receive compensation
              for partner recommendations or products linked across our site
              at no extra cost to you.
            </p>
          </div>

          {/* Ingredient Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {METABOLIC_COMPOUNDS.map((compound) => (
              <div
                key={compound.name}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div>
                  <span
                    className={`inline-block rounded-full border px-2.5 py-0.5 text-xs font-semibold ${compound.badgeColor} mb-4`}
                  >
                    {compound.tag}
                  </span>

                  <h3 className="text-xl font-semibold text-slate-900 font-serif">
                    {compound.name}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {compound.description}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-slate-100">
                  <p className="text-xs font-medium text-slate-500">
                    {compound.target}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <a
              href="/go/gluco6?src=home_ingredients"
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl border border-[#047857] px-6 py-3 text-sm font-semibold text-[#047857] transition-colors hover:bg-[#047857] hover:text-white"
            >
              See the full Gluco6 label →
            </a>
          </div>

          {/* Cinematic Gluco6 Product Showcase */}
          <div className="mx-auto mt-16 max-w-3xl">
            <div className="mb-6 text-center">
              <h2 className="font-serif text-3xl font-normal text-[#0E7C7B]">
                Meet Gluco6
              </h2>

              <p className="mt-3 text-sm md:text-base text-slate-600">
                Take a closer look at the formula, its featured ingredients,
                and the product information before deciding whether it is
                appropriate for you.
              </p>
            </div>

            <VideoLightbox
              vimeoId="1241398244"
              thumbnailSrc="/video-thumbnail-2.jpg"
              thumbnailAlt="Watch the Gluco6 cinematic product showcase"
            />

            <p className="mt-3 text-center text-xs text-slate-500">
              Gluco6 is a dietary supplement. The label lists 30 capsules per
              bottle and a suggested use of one capsule once a day. The
              button below opens the seller&apos;s website in a new tab, where
              you can review the full label yourself.
            </p>
          </div>

          {/* Affiliate CTA */}
          <div className="mt-12 flex flex-col items-center justify-center gap-6 text-center">
            <a
              href={AFFILIATE_OFFER_URL}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="inline-flex items-center justify-center rounded-xl bg-[#047857] px-8 py-4 text-base font-semibold text-white shadow-md hover:bg-[#065F46] hover:scale-[1.02] transition-all"
            >
              Explore Gluco6 →
            </a>
            <p className="max-w-xl text-xs leading-relaxed text-slate-500">
              Affiliate disclosure: We may earn a commission if you purchase
              through this link, at no additional cost to you.
            </p>

          </div>
        </div>
      </section>

      {/* How it works and FAQ */}
      <section id="how-it-works" className="bg-background px-4 py-12 md:py-16">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-3xl font-normal text-[#0E7C7B]">
            How the AI Diet Calculator works
          </h2>
          <p className="mt-3 text-sm text-slate-600 md:text-base">
            The &ldquo;AI&rdquo; in our name means automated: the calculators apply published
            equations to your numbers instantly. They are not a chatbot or a trained AI model, and
            the same inputs always give the same estimate.
          </p>

          <h3 className="mt-8 font-serif text-xl font-semibold text-slate-900">
            1. Resting energy (BMR)
          </h3>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            We use the Mifflin-St Jeor equation: 10 &times; weight (kg) + 6.25 &times; height (cm)
            &minus; 5 &times; age, then +5 for men or &minus;161 for women.
          </p>

          <h3 className="mt-6 font-serif text-xl font-semibold text-slate-900">
            2. Maintenance calories
          </h3>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            Your BMR is multiplied by an activity factor: sedentary 1.2, light 1.375, moderate
            1.55, very active 1.725.
          </p>

          <h3 className="mt-6 font-serif text-xl font-semibold text-slate-900">
            3. Your calorie target
          </h3>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            To lose weight the target is maintenance minus 500 calories, with a floor of 1,200 (or
            your maintenance, if that is lower). To gain, it is maintenance plus 300.
          </p>

          <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <h3 className="font-serif text-xl font-semibold text-slate-900">Worked example</h3>
            <p className="mt-2 text-sm text-slate-600 md:text-base">
              A 30-year-old man, 5&prime;11&Prime; (180 cm), 176 lb (80 kg), with a desk job:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 md:text-base">
              <li>BMR is about 1,780 calories a day.</li>
              <li>Sedentary maintenance is 1,780 &times; 1.2, about 2,136 calories.</li>
              <li>A weight-loss target is 2,136 &minus; 500, about 1,636 calories, above the 1,200 floor.</li>
            </ul>
            <p className="mt-2 text-xs text-slate-600">
              Example only. Results are estimates for general information, not medical advice.
            </p>
          </div>

          <h2 className="mt-12 font-serif text-3xl font-normal text-[#0E7C7B]">
            AI diet calculator FAQ
          </h2>

          <h3 className="mt-6 font-serif text-xl font-semibold text-slate-900">
            How accurate is an AI diet calculator?
          </h3>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            It gives an estimate, not a measurement. Mifflin-St Jeor is a widely used equation, but
            real needs vary with muscle mass, activity and other factors. Treat the result as a
            starting point, not medical advice.
          </p>

          <h3 className="mt-6 font-serif text-xl font-semibold text-slate-900">
            What formula does this calculator use?
          </h3>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            The Mifflin-St Jeor equation (Mifflin and colleagues, 1990) for resting energy, then a
            standard activity multiplier for maintenance calories.
          </p>

          <h3 className="mt-6 font-serif text-xl font-semibold text-slate-900">
            How is my calorie target for weight loss calculated?
          </h3>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            Maintenance calories minus 500, never below 1,200 calories (or your maintenance, if it
            is lower). Large changes in eating are not right for everyone, so talk to a doctor or
            registered dietitian first if you have a medical condition.
          </p>

          <h3 className="mt-6 font-serif text-xl font-semibold text-slate-900">
            What is the difference between BMR, maintenance calories and macros?
          </h3>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            BMR is the energy your body is estimated to use at rest. Maintenance calories add your
            activity on top. Macros split a calorie target into grams of protein, fat and
            carbohydrate.
          </p>

          <h3 className="mt-6 font-serif text-xl font-semibold text-slate-900">
            How often should I recalculate my numbers?
          </h3>
          <p className="mt-2 text-sm text-slate-600 md:text-base">
            Whenever your weight, activity level or goal changes noticeably, since each of them feeds
            the result.
          </p>
        </div>
      </section>

      {/* Existing Resource Library */}
      <ResourceLibrary />
    </main>
  )
}
