import { NextRequest, NextResponse } from "next/server";
import { PLAYERS } from "@/lib/data";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const player = PLAYERS.find((p) => p.id === id || p.slug === id) || PLAYERS[0];
  return NextResponse.json({ player });
}
