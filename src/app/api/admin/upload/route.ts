import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const cookie = req.cookies.get("zgoal_admin");
  if (!cookie || cookie.value !== "authenticated") {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  // Ready for multipart/form-data upload + Sharp/Canvas center ZGoal watermark generation
  // Original file saved to private storage; watermarked previewUrl saved to public/uploads/previews
  return NextResponse.json({
    ok: true,
    message: "آپلود و اعمال واترمارک مرکزی ZGoal آماده اتصال به فضای ذخیره‌سازی است."
  });
}
