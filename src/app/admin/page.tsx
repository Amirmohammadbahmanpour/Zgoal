"use client";

import { useState } from "react";
import { Images, LayoutGrid, Lock, Menu, Newspaper, Settings, Trophy, X } from "lucide-react";
import { MATCHES, NEWS_ITEMS } from "@/lib/data";

type AdminTab = "dashboard" | "matches" | "albums" | "news" | "settings";

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "dashboard", label: "داشبورد", icon: LayoutGrid },
  { id: "matches", label: "مسابقات", icon: Trophy },
  { id: "albums", label: "آلبوم‌های عکس", icon: Images },
  { id: "news", label: "اخبار داغ", icon: Newspaper },
  { id: "settings", label: "پکیج‌ها و تعرفه", icon: Settings }
];

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [tab, setTab] = useState<AdminTab>("dashboard");

  const handleLogin = async () => {
    setError("");
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password })
    });
    if (res.ok) {
      setAuthed(true);
    } else {
      setError("رمز عبور اشتباه است (پیش‌فرض لوکال: 1234)");
    }
  };

  if (!authed) {
    return (
      <div className="py-12">
        <div className="rounded-md border border-zg-line bg-zg-surface p-5 text-center">
          <div className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-full bg-zg-green/15 text-zg-green">
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mb-1 text-base font-extrabold">ورود به پنل ادمین ZGoal</h1>
          <p className="mb-4 text-xs text-zg-muted">صفحه رمزدار مدیریت مسابقات، آلبوم‌ها و اخبار</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="رمز عبور ادمین"
            className="mb-3 w-full rounded-md border border-zg-line bg-zg-bg px-3 py-2.5 text-xs text-zg-text outline-none focus:border-zg-green"
          />
          {error && <p className="mb-2 text-[11px] text-red-400">{error}</p>}
          <button
            onClick={handleLogin}
            className="w-full rounded-md bg-zg-green py-2.5 text-xs font-extrabold text-white"
          >
            ورود به مدیریت
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="py-4">
      <div className="mb-4 flex items-center justify-between border-b border-zg-line pb-3">
        <button
          onClick={() => setDrawerOpen(true)}
          className="grid h-9 w-9 place-items-center rounded-md border border-zg-line bg-zg-surface"
          aria-label="منوی مدیریت"
        >
          <Menu className="h-5 w-5" />
        </button>
        <span className="rounded bg-zg-green/15 px-2.5 py-1 text-[11px] font-bold text-zg-green">
          پنل مدیریت زی‌گل
        </span>
      </div>

      {/* Right-side RTL Slide-out Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-center bg-black/65"
          onClick={(e) => {
            if (e.target === e.currentTarget) setDrawerOpen(false);
          }}
        >
          <div className="relative h-full w-full max-w-[412px]">
            <aside className="absolute bottom-0 right-0 top-0 flex w-[268px] flex-col border-l border-zg-line bg-[#12161B] p-4">
              <div className="mb-4 flex items-center justify-between border-b border-zg-line pb-3">
                <strong className="text-sm font-extrabold">مدیریت ZGoal</strong>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="grid h-8 w-8 place-items-center rounded border border-zg-line"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="space-y-1.5">
                {NAV_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setTab(item.id);
                        setDrawerOpen(false);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-md px-3 py-2.5 text-xs font-bold ${
                        tab === item.id ? "bg-zg-green text-white" : "text-zg-muted hover:bg-zg-surface"
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </aside>
          </div>
        </div>
      )}

      {tab === "dashboard" && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="rounded-md border border-zg-line bg-zg-surface p-3">
              <span className="text-[11px] text-zg-muted">مسابقات ثبت‌شده</span>
              <strong className="mt-1 block text-xl font-black text-zg-green">{MATCHES.length}</strong>
            </div>
            <div className="rounded-md border border-zg-line bg-zg-surface p-3">
              <span className="text-[11px] text-zg-muted">اخبار منتشرشده</span>
              <strong className="mt-1 block text-xl font-black">{NEWS_ITEMS.length}</strong>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button onClick={() => setTab("matches")} className="rounded-md border border-zg-line bg-zg-surface p-3 text-xs font-bold">
              + ثبت مسابقه و نتیجه
            </button>
            <button onClick={() => setTab("albums")} className="rounded-md border border-zg-line bg-zg-surface p-3 text-xs font-bold">
              + آپلود عکس در آلبوم
            </button>
          </div>
        </div>
      )}

      {tab === "matches" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold">مدیریت مسابقات</h2>
            <button className="rounded bg-zg-green px-3 py-1.5 text-xs font-bold text-white">+ مسابقه جدید</button>
          </div>
          {MATCHES.map((m) => (
            <div key={m.id} className="flex items-center justify-between rounded-md border border-zg-line bg-zg-surface p-3 text-xs">
              <div>
                <strong>{m.homeTeam} - {m.awayTeam}</strong>
                <div className="text-[10px] text-zg-muted">{m.leagueName}</div>
              </div>
              <span dir="ltr" className="rounded border border-zg-line bg-zg-bg px-2 py-1 font-extrabold">
                {m.homeScore} - {m.awayScore}
              </span>
            </div>
          ))}
        </div>
      )}

      {tab === "albums" && (
        <div className="space-y-3">
          <h2 className="text-sm font-extrabold">آپلود عکس در آلبوم مسابقه</h2>
          <div className="rounded-md border border-dashed border-zg-line bg-zg-surface p-5 text-center text-xs text-zg-muted">
            انتخاب عکس‌های مسابقه برای آپلود و اعمال خودکار واترمارک مرکزی ZGoal
          </div>
          <button className="w-full rounded-md bg-zg-green py-2.5 text-xs font-extrabold text-white">
            + افزودن عکس به آلبوم
          </button>
        </div>
      )}

      {tab === "news" && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold">اخبار داغ</h2>
            <button className="rounded bg-zg-green px-3 py-1.5 text-xs font-bold text-white">+ خبر جدید</button>
          </div>
          {NEWS_ITEMS.map((n) => (
            <div key={n.id} className="rounded-md border border-zg-line bg-zg-surface p-3 text-xs font-bold">
              {n.title}
            </div>
          ))}
        </div>
      )}

      {tab === "settings" && (
        <div className="space-y-2.5 text-xs">
          <h2 className="text-sm font-extrabold">تعرفه پلکانی و پکیج‌ها</h2>
          <div className="rounded-md border border-zg-line bg-zg-surface p-3">
            عکس اول: <strong className="text-zg-green">۷۰٬۰۰۰ تومان</strong> — هر عکس اضافه: <strong className="text-zg-green">۶۰٬۰۰۰ تومان</strong>
          </div>
        </div>
      )}
    </div>
  );
}
