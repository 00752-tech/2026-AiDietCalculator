import { NextRequest, NextResponse } from "next/server"

const HOP = "https://0fe1au6se6bldvc1xldnlo8r7r.hop.clickbank.net/"

export function GET(req: NextRequest) {
  const src = (req.nextUrl.searchParams.get("src") || "direct")
    .replace(/[^a-z0-9_]/gi, "")
    .slice(0, 24)
  const url = new URL(HOP)
  url.searchParams.set("traffic_source", "ai_calc")
  url.searchParams.set("tid", src)
  return NextResponse.redirect(url, 302)
}
