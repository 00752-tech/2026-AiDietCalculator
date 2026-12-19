import Link from "next/link"
import { TOOL_CONTENT, type ToolSlug } from "@/lib/tool-content"
import { webApplicationSchema } from "@/lib/schema"
import { TOOL_SOURCES } from "@/lib/tool-sources"

export function ToolContent({ slug }: { slug: ToolSlug }) {
  const c = TOOL_CONTENT[slug]
  const s = TOOL_SOURCES[slug]

  // Built from the same strings that are rendered below, so the FAQ markup always matches the visible text.
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: c.followups.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }

  return (
    <div className="mt-12 space-y-10 text-base leading-relaxed text-[#0F1B2A]/75">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationSchema(slug)) }}
      />

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-[#0F1B2A]">How it is calculated</h2>
        <p>{c.method.equation}</p>
        <p>
          <span className="font-medium text-[#0F1B2A]">Inputs:</span> {c.method.inputs}
        </p>
        <p>
          <span className="font-medium text-[#0F1B2A]">Not included:</span> {c.method.excludes}
        </p>
      </section>

      <section>
        <div tabIndex={0} role="region" aria-label="Comparison table" className="overflow-x-auto rounded-xl border border-[#0F1B2A]/10 bg-white">
          <table className="w-full text-left text-sm">
            <caption className="px-4 pb-2 pt-4 text-left font-medium text-[#0F1B2A]">{c.table.title}</caption>
            <thead>
              <tr className="border-b border-[#0F1B2A]/10 text-[#0F1B2A]">
                {c.table.head.map((h) => (
                  <th key={h} scope="col" className="px-4 py-2 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {c.table.rows.map((row, i) => (
                <tr key={i} className="border-b border-[#0F1B2A]/5 last:border-0">
                  {row.map((cell, j) => (
                    <td key={j} className="px-4 py-2">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-serif text-2xl text-[#0F1B2A]">Common questions</h2>
        {c.followups.map((f) => (
          <div key={f.q} className="space-y-2">
            <h3 className="font-sans text-lg font-semibold leading-snug text-[#0E7C7B]">{f.q}</h3>
            <p>{f.a}</p>
          </div>
        ))}
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-[#0F1B2A]">Who this is not for</h2>
        <ul className="list-disc space-y-2 pl-6">
          {c.limits.map((l) => (
            <li key={l}>{l}</li>
          ))}
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl text-[#0F1B2A]">Sources and notes</h2>
        <ul className="list-disc space-y-2 pl-6">
          {s.sources.map((src) => (
            <li key={src.href}>
              {src.cite}{" "}
              <a
                href={src.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open the source: ${src.short}`}
                className="text-[#0E7C7B] underline underline-offset-4"
              >
                Open the source
              </a>
            </li>
          ))}
        </ul>
        {s.notes.map((note) => (
          <p key={note}>{note}</p>
        ))}
      </section>

      {/* VIDEO SLOT: Add YouTube Short for this calculator here, with transcript below */}
      {slug === "calorie" && <>{/* Intended videos: Same Weight Different Burn, Guess My Maintenance */}</>}
      {slug === "bmr" && <>{/* Intended video: At 2 AM Your Body Burns */}</>}
      {/* Transcript (add this heading and text when the video is live): Transcript will match the video numbers exactly. */}

      <section className="space-y-2">
        <p>
          <span className="font-medium text-[#0F1B2A]">Next step:</span>{" "}
          <Link href={c.next.href} className="text-[#0E7C7B] underline underline-offset-4">
            {c.next.name}
          </Link>
          . {c.next.line}
        </p>
        <p>
          Not sure where to begin?{" "}
          <Link href="/start" className="text-[#0E7C7B] underline underline-offset-4">
            Use the start guide
          </Link>
          .
        </p>
      </section>

      <p className="text-xs text-[#0F1B2A]/70">
        General information only, not medical advice. Talk to a healthcare professional for personal decisions.
      </p>
    </div>
  )
}
