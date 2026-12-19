import { NextRequest, NextResponse } from "next/server";
import { MATCHES } from "@/lib/data";

export async function GET(req: NextRequest) {
  const ageGroup = req.nextUrl.searchParams.get("ageGroup");
  const list =
    ageGroup && ageGroup !== "all"
      ? MATCHES.filter((m) => m.ageGroup === ageGroup)
      : MATCHES;

  // Live matches first, then finished/scheduled
  const ordered = [
    ...list.filter((m) => m.status === "live"),
    ...list.filter((m) => m.status !== "live")
  ];

  return NextResponse.json({ matches: ordered });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  // Ready for Prisma: await prisma.match.create({ data: ... })
  return NextResponse.json({ ok: true, created: body }, { status: 201 });
}
