// Steph and Biscuit: the fictional (AI-generated) calculator guides.
// Phase 1 test. Set SHOW_STEPH to false to hide everything (image, caption and
// the extra homepage grid) in one change. Do not use this component next to the
// Gluco6 card, on /go or on /v.
export const SHOW_STEPH = true

export function StephGuide() {
  if (!SHOW_STEPH) return null
  return (
    <figure className="-mt-6 mb-4 flex items-center gap-4 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:mt-0 lg:mb-0 lg:flex-col lg:items-center lg:gap-3 lg:self-start">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/steph/steph-hero-480.webp"
        srcSet="/steph/steph-hero-480.webp 480w, /steph/steph-hero-720.webp 720w"
        sizes="(min-width: 1280px) 360px, (min-width: 1024px) 280px, 96px"
        width={720}
        height={960}
        alt="Steph, a fictional calculator guide, power walking her dog Biscuit with a blank sticky note on her forehead."
        fetchPriority="high"
        decoding="async"
        className="h-auto w-24 shrink-0 rounded-lg lg:w-[280px] lg:rounded-xl xl:w-[360px]"
      />
      <figcaption className="text-xs leading-snug text-slate-600 lg:text-center lg:text-sm">
        Steph and Biscuit, our fictional (AI-generated) calculator guides.
      </figcaption>
    </figure>
  )
}
