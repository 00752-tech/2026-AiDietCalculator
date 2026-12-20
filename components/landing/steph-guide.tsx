// Steph and Biscuit: the fictional (AI-generated) calculator guides.
// Phase 1 test. Set SHOW_STEPH to false to hide everything (image, caption and
// the extra homepage grid) in one change. Do not use this component next to the
// Gluco6 card, on /go or on /v.
export const SHOW_STEPH = true

export function StephGuide() {
  if (!SHOW_STEPH) return null
  return (
    <figure className="-mt-6 mb-4 flex items-center gap-4 md:col-start-2 md:row-span-3 md:row-start-1 md:mt-0 md:mb-0 md:flex-col md:items-center md:gap-3 md:self-start">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/steph/steph-hero-480.webp"
        srcSet="/steph/steph-hero-480.webp 480w, /steph/steph-hero-720.webp 720w"
        sizes="(min-width: 768px) 280px, 72px"
        width={720}
        height={960}
        alt="Steph, a fictional calculator guide, power walking her dog Biscuit with a blank sticky note on her forehead."
        fetchPriority="high"
        decoding="async"
        className="h-auto w-[72px] shrink-0 rounded-lg md:w-[280px] md:rounded-xl"
      />
      <figcaption className="text-xs leading-snug text-slate-600 md:text-center md:text-sm">
        Steph and Biscuit, our fictional (AI-generated) calculator guides.
      </figcaption>
    </figure>
  )
}
