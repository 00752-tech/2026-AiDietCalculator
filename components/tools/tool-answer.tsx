import { TOOL_CONTENT, type ToolSlug } from "@/lib/tool-content"

export function ToolAnswer({ slug }: { slug: ToolSlug }) {
  return <p className="mb-6 text-base leading-relaxed text-[#0F1B2A]/80">{TOOL_CONTENT[slug].answer}</p>
}
