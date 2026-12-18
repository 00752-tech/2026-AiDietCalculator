// Shared structured data (JSON-LD) for aidietcalculator.com.
// Organization and WebSite are emitted once, in app/layout.tsx. Pages reference them by @id.

import { TOOL_SOURCES } from "@/lib/tool-sources"

export const SITE_URL = "https://aidietcalculator.com"
export const ORG_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": ORG_ID,
  name: "AI Diet Calculator",
  alternateName: "AiDietCalculator.com",
  url: SITE_URL,
  logo: `${SITE_URL}/android-chrome-512x512.png`,
  email: "legal@aidietcalculator.com",
  sameAs: ["https://www.facebook.com/aidietcalculator"],
}

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "AI Diet Calculator",
  url: SITE_URL,
  description:
    "Free calculators for daily calories, BMR, macros, protein, BMI and reference body weight. Results are estimates for general information only.",
  inLanguage: "en-US",
  publisher: { "@id": ORG_ID },
}

export function webPageSchema(opts: {
  path: string
  name: string
  description: string
  type?: "WebPage" | "AboutPage" | "CollectionPage"
  extra?: Record<string, unknown>
}) {
  const url = `${SITE_URL}${opts.path === "/" ? "" : opts.path}`
  return {
    "@context": "https://schema.org",
    "@type": opts.type ?? "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: "en-US",
    isPartOf: { "@id": WEBSITE_ID },
    publisher: { "@id": ORG_ID },
    ...opts.extra,
  }
}

export const TOOLS = {
  bmr: {
    name: "BMR Calculator",
    path: "/tools/bmr-calculator",
    description:
      "Estimate your basal metabolic rate (BMR), the calories your body uses at rest, from your age, sex, height and weight.",
  },
  calorie: {
    name: "Calorie Calculator",
    path: "/tools/calorie-calculator",
    description:
      "Estimate your daily calorie needs and a calorie target for your goal, based on your body metrics and activity level.",
  },
  macro: {
    name: "Macro Calculator",
    path: "/tools/macro-calculator",
    description:
      "Split your daily calories into protein, carbohydrate and fat targets for your goal, based on your body metrics.",
  },
  protein: {
    name: "Protein Calculator",
    path: "/tools/protein-calculator",
    description: "Estimate your daily protein target in grams from your body weight and goal.",
  },
  bmi: {
    name: "BMI Calculator",
    path: "/tools/bmi-calculator",
    description:
      "Calculate your BMI from height and weight and see which category it falls in. BMI is a quick screening number, not a full picture of health.",
  },
  "ideal-weight": {
    name: "Ideal Weight Calculator",
    path: "/tools/ideal-weight-calculator",
    description:
      "Estimate an ideal body weight from your height and sex. It is a reference estimate, not a complete measure of health.",
  },
} as const

export type ToolKey = keyof typeof TOOLS

export function webApplicationSchema(key: ToolKey) {
  const t = TOOLS[key]
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "@id": `${SITE_URL}${t.path}#app`,
    name: t.name,
    url: `${SITE_URL}${t.path}`,
    description: t.description,
    applicationCategory: "HealthApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    inLanguage: "en-US",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": ORG_ID },
    // The same sources are listed in the visible "Sources and notes" section on the page (lib/tool-sources.ts).
    isBasedOn: TOOL_SOURCES[key].sources.map((src) => ({
      "@type": "CreativeWork",
      name: src.cite,
      url: src.href,
    })),
  }
}

export function itemListSchema(keys: ToolKey[]) {
  return {
    "@type": "ItemList",
    itemListElement: keys.map((k, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: TOOLS[k].name,
      url: `${SITE_URL}${TOOLS[k].path}`,
    })),
  }
}
