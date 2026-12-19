import { NextRequest, NextResponse } from "next/server";
import { LEADERBOARDS, MATCHES, STANDINGS } from "@/lib/data";
import { AgeGroupSlug } from "@/lib/types";

export async function GET(req: NextRequest) {
  const raw = req.nextUrl.searchParams.get("ageGroup") || "u15";
  const ageGroup: AgeGroupSlug = raw === "u14" || raw === "u21" ? raw : "u15";

  return NextResponse.json({
    ageGroup,
    standings: STANDINGS[ageGroup],
    leaderboards: LEADERBOARDS[ageGroup],
    matches: MATCHES.filter((m) => m.ageGroup === ageGroup)
  });
}
