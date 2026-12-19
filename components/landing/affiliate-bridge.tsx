"use client"

import { track } from "@vercel/analytics"
import { VideoLightbox } from "@/components/landing/video-lightbox"

export type BridgeCalculator = "bmi" | "bmr" | "calorie" | "ideal-weight" | "macro" | "protein"

const COPY: Record<BridgeCalculator, { headline: string; body: string }> = {
  bmi: {
    headline: "BMI is one measurement, not the whole picture",
    body: "BMI is a quick screening number based on height and weight. It doesn't reflect muscle mass or body composition. Some people also read supplement labels as part of their routine. If you're curious, here are two short videos and the full Gluco6 label so you can judge for yourself.",
  },
  bmr: {
    headline: "Your resting rate is only one part of the equation",
    body: "BMR estimates the energy your body uses at rest. It's a useful baseline for planning, not a complete picture. Some people also read supplement labels as part of their routine. If you're curious, here are two short videos and the full Gluco6 label so you can judge for yourself.",
  },
  calorie: {
    headline: "A calorie target is a starting point",
    body: "Your calorie target gives you a practical baseline for planning. Some people also read supplement labels as part of their routine. If you're curious, here are two short videos and the full Gluco6 label so you can judge for yourself.",
  },
  "ideal-weight": {
    headline: "A calculated weight is a reference, not a verdict",
    body: "Ideal weight formulas produce an estimate from height and sex. They don't reflect body composition or overall health. Some people also read supplement labels as part of their routine. If you're curious, here are two short videos and the full Gluco6 label so you can judge for yourself.",
  },
  macro: {
    headline: "Macro targets organize your nutrition, not the whole story",
    body: "Protein, carbohydrate and fat targets help you structure your meals. Some people also read supplement labels as part of their routine. If you're curious, here are two short videos and the full Gluco6 label so you can judge for yourself.",
  },
  protein: {
    headline: "Protein is one important piece of nutrition",
    body: "Your protein target is one component of a balanced approach. Some people also read supplement labels as part of their routine. If you're curious, here are two short videos and the full Gluco6 label so you can judge for yourself.",
  },
}

const DEFAULT_COPY = {
  headline: "A calorie estimate is a starting point",
  body: "Your numbers give you a useful baseline. Some people also read supplement labels as part of their routine. If you're curious, here's a closer look at Gluco6.",
}

export interface PersonalStats {
  target?: number
  proteinG?: number
  goal?: "lose" | "maintain" | "gain"
  bmi?: number
  bmr?: number
  weight?: number
  weightUnit?: string
}

function personalCopy(p?: PersonalStats) {
  if (!p) return null
  if (p.weight && p.weightUnit) {
    return {
      headline: `Your reference weight: ${p.weight} ${p.weightUnit}`,
      body: "That's a formula-based reference from your height and sex, not a verdict on your health. Some people also read supplement labels as part of their routine. If you're curious, here's the full ingredient list and label for Gluco6 so you can judge for yourself.",
    }
  }
  if (p.bmi) {
    return {
      headline: `Your BMI: ${p.bmi}`,
      body: "BMI is a rough screening number and doesn't reflect muscle or body composition. Some people also read supplement labels as part of their routine. If you're curious, here's the full ingredient list and label for Gluco6 so you can judge for yourself.",
    }
  }
  if (p.bmr && !p.target && !p.proteinG) {
    return {
      headline: `Your resting rate: ${p.bmr.toLocaleString("en-US")} kcal per day`,
      body: "That's an estimate of the energy your body uses at rest. Some people also read supplement labels as part of their routine. If you're curious, here's the full ingredient list and label for Gluco6 so you can judge for yourself.",
    }
  }
  const parts: string[] = []
  if (p.target) parts.push(`${p.target.toLocaleString("en-US")} kcal`)
  if (p.proteinG) parts.push(`${p.proteinG} g protein`)
  if (parts.length === 0) return null
  const headline = `Your plan: ${parts.join(" and ")} per day`
  const body =
    "Your numbers are a practical baseline. Some people also look at supplement labels. If you're curious, here's the full ingredient list and label for Gluco6 so you can judge for yourself."
  return { headline, body }
}

interface AffiliateBridgeProps {
  calculator?: BridgeCalculator
  personal?: PersonalStats
}

export function AffiliateBridge({ calculator, personal }: AffiliateBridgeProps) {
  const copy = personalCopy(personal) ?? (calculator ? COPY[calculator] : DEFAULT_COPY)
  const source = calculator ?? "home"
  const href = `/go/gluco6?src=${source.replace(/-/g, "_")}_result`

  const trackOutboundClick = () => {
    if (typeof window !== "undefined" && (window as any).clarity) {
      (window as any).clarity("set", "vsl_preframe_clicked", "true")
    }
    track("bridge_cta_click", { source, personalized: Boolean(personal) })
  }

  return (
    <div className="rounded-xl border-2 border-[#0E7C7B]/20 bg-[#0E7C7B]/[0.04] p-6 text-center">
      <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#0E7C7B]">
        ✦ Recommended Next Step For Your Results
      </p>
      <h2 className="mb-3 font-serif text-2xl text-[#0F1B2A]">{copy.headline}</h2>
      <p className="mx-auto mb-5 max-w-sm text-base leading-relaxed text-[#0F1B2A]/70">{copy.body}</p>

      {calculator && (
        <div className="mb-5 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
          <div>
            <VideoLightbox
              vimeoId="1241017019"
              vimeoHash="6d3c8473df"
              thumbnailSrc="/video-thumbnail.jpeg"
              thumbnailAlt="Watch: why accurate calorie tracking is only part of the equation"
              onOpen={() => track("calculator_video_open", { calculator, video: "tracking-is-only-part" })}
            />
            <p className="mt-2 text-xs leading-snug text-[#0F1B2A]/70">
              Why accurate calorie tracking is only part of the equation
            </p>
          </div>
          <div>
            <VideoLightbox
              vimeoId="1241398244"
              thumbnailSrc="/video-thumbnail-2.jpg"
              thumbnailAlt="Watch the Gluco6 cinematic product showcase"
              onOpen={() => track("calculator_video_open", { calculator, video: "gluco6-showcase" })}
            />
            <p className="mt-2 text-xs leading-snug text-[#0F1B2A]/70">
              Gluco6: ingredients and product details
            </p>
          </div>
        </div>
      )}

      <a
        href={href}
        rel="sponsored nofollow noopener"
        target="_blank"
        onClick={trackOutboundClick}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-[#047857] px-6 py-4 text-sm font-semibold text-white shadow-md transition-all hover:bg-[#065F46] md:text-base"
      >
        See the Gluco6 label &amp; ingredients →
      </a>
      <p className="mt-2 text-xs leading-snug text-[#0F1B2A]/70">
        Opens the official Gluco6 page, where you can see the label, ingredients and current pricing.
      </p>
      <p className="mt-3 text-xs leading-snug text-[#0F1B2A]/70">
        Affiliate disclosure: we may earn a commission if you purchase through this link, at no extra cost to you. Talk to your doctor before starting any supplement.
      </p>
      <p className="mt-1 text-[11px] leading-snug text-[#0F1B2A]/70">
        These statements have not been evaluated by the Food and Drug Administration. This product is not intended to diagnose, treat, cure, or prevent any disease.
      </p>
    </div>
  )
}
// end of file
