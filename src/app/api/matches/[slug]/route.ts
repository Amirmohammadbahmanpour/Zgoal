import { NextRequest, NextResponse } from "next/server";
import { MATCHES } from "@/lib/data";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const match = MATCHES.find((m) => m.slug === slug);
  if (!match) {
    return NextResponse.json({ error: "Match not found" }, { status: 404 });
  }
  return NextResponse.json({ match });
}
