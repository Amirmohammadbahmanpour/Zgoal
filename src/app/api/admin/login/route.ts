import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { password } = (await req.json()) as { password?: string };
  const expected = process.env.ADMIN_PASSWORD || "1234";

  if (!password || password !== expected) {
    return NextResponse.json({ ok: false, error: "رمز عبور اشتباه است" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set("zgoal_admin", "authenticated", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7
  });
  return res;
}
