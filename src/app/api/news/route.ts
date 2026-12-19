import { NextRequest, NextResponse } from "next/server";
import { NEWS_ITEMS } from "@/lib/data";

export async function GET() {
  return NextResponse.json({ news: NEWS_ITEMS });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  // Ready for Prisma: await prisma.newsItem.create({ data: ... })
  return NextResponse.json({ ok: true, created: body }, { status: 201 });
}
