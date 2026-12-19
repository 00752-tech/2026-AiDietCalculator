import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const BASE = "https://aidietcalculator.com";
const CALC_PATH = "/tools/calorie-calculator";

const SOURCES: Record<string, string> = {
  tt: "tiktok",
  ig: "instagram",
  yt: "youtube",
  fb: "facebook",
};

const VIDEOS: Record<string, string> = {
  v1: "v1_same_weight",
  v2: "v2_guess_maintenance",
  v3: "v3_bmr_not_tdee",
};

export function GET(req: NextRequest) {
  const code = req.nextUrl.pathname.split("/").filter(Boolean).pop() ?? "";
  const [p, v] = code.toLowerCase().split("-");
  const source = SOURCES[p];
  if (!source) return NextResponse.redirect(`${BASE}${CALC_PATH}`, 302);

  const url = new URL(`${BASE}${CALC_PATH}`);
  url.searchParams.set("utm_source", source);
  url.searchParams.set("utm_medium", "short_video");
  url.searchParams.set("utm_campaign", "calories_my_body");
  url.searchParams.set("utm_content", VIDEOS[v ?? ""] ?? "bio");
  return NextResponse.redirect(url, 302);
}
