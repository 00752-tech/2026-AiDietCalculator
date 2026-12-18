import { NextRequest, NextResponse } from "next/server"

const HOP = "https://0fe1au6se6bldvc1xldnlo8r7r.hop.clickbank.net/"

// Placement names the site actually uses. Only these reach ClickBank as the tid; anything else is recorded as "other".
// When you add a new /go/gluco6?src=... link, add its name here too (the safety check in the update script will remind you).
const PLACEMENTS = new Set([
  "home_offer",
  "home_ingredients",
  "home_result",
  "calorie_result",
  "macro_result",
  "bmr_result",
  "bmi_result",
  "protein_result",
  "ideal_weight_result",
  "direct",
])

export function GET(req: NextRequest) {
  const requested = (req.nextUrl.searchParams.get("src") || "direct")
    .replace(/[^a-z0-9_]/gi, "")
    .slice(0, 24)
    .toLowerCase()
  const src = PLACEMENTS.has(requested) ? requested : "other"
  const url = new URL(HOP)
  url.searchParams.set("traffic_source", "ai_calc")
  url.searchParams.set("tid", src)
  return NextResponse.redirect(url, 302)
}
