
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
              Your Metabolic Diagnostic
            </h1>
            <p className="text-lg text-[#0F1B2A]/70">
              Real numbers for your body. Built on the Mifflin-St Jeor
              equation, a widely used method for estimating resting energy
              expenditure.
            </p>
            <p className="mt-4 text-base text-[#0F1B2A]/70">
              Six free calculators estimate your calories, BMR, macros, protein, BMI and ideal weight from your own
              numbers. Results are estimates for general information only.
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
              ["BMR Calculator", "/tools/bmr-calculator", "The calories your body is estimated to use at rest."],
              ["Calorie Calculator", "/tools/calorie-calculator", "Your estimated daily maintenance calories and a target for your goal."],
              ["Macro Calculator", "/tools/macro-calculator", "Grams of protein, fat and carbohydrate for your calorie target."],
              ["Protein Calculator", "/tools/protein-calculator", "A daily protein estimate from your weight and goal."],
              ["BMI Calculator", "/tools/bmi-calculator", "Your height-to-weight ratio, for context."],
              ["Ideal Weight Calculator", "/tools/ideal-weight-calculator", "A formula-based weight reference for your height."],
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

      {/* Existing Resource Library */}
      <ResourceLibrary />
    </main>
  )
}
