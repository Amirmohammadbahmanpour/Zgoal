import Link from "next/link";
import { Lock } from "lucide-react";

export default function MorePage() {
  return (
    <div className="space-y-4 py-4">
      <h1 className="text-[15px] font-extrabold">خدمات و پکیج‌های ZGoal</h1>

      <div className="rounded-md border border-zg-line bg-zg-surface p-4">
        <strong className="mb-1.5 block text-sm">پکیج‌های جدید پوشش مسابقه‌ای زی‌گل</strong>
        <p className="text-xs leading-relaxed text-zg-muted">
          پکیج‌های قدیمی حذف شدند. پس از ثبت متن و تعرفه نهایی پکیج‌های جدید ZGoal از پنل مدیریت یا فایل پیکربندی، در این بخش نمایش داده می‌شوند.
        </p>
      </div>

      <Link
        href="/admin"
        className="flex items-center justify-between rounded-md border border-zg-line bg-zg-surface p-4 hover:border-zg-green"
      >
        <div className="flex items-center gap-3">
          <Lock className="h-5 w-5 text-zg-green" />
          <div>
            <strong className="block text-sm">ورود به پنل ادمین زی‌گل</strong>
            <span className="text-[11px] text-zg-muted">مدیریت مسابقات، آلبوم‌های عکس و اخبار داغ</span>
          </div>
        </div>
        <span className="text-xs font-bold text-zg-green">ورود</span>
      </Link>
    </div>
  );
}
