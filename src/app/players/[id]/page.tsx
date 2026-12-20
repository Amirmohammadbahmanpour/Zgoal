"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowRight, Award, Calendar, Camera, Check, Clock, Download, Globe, Link2, Shirt, Star, Trophy, User } from "lucide-react";
import { getPlayerById } from "@/lib/data";
import { ClubCrest } from "@/components/ClubCrest";
import { useCart } from "@/components/CartContext";
import { buildTelegramCheckoutUrl, calculateTieredPhotoPrice, formatToman } from "@/lib/pricing";

export default function PlayerProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const player = getPlayerById(id);
  const [tab, setTab] = useState<"overview" | "gallery">("overview");
  const { items, togglePhoto, hasPhoto } = useCart();

  const total = calculateTieredPhotoPrice(items.length);
  const tgUrl = buildTelegramCheckoutUrl({
    matchTitle: `عکس شخصی ${player.fullName}`,
    photoCodes: items.map((i) => i.code)
  });

  const downloadPlayerPDF = () => {
    const logoSvg = `<svg width="32" height="32" viewBox="0 0 46 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="42" height="42" x="2" y="3" rx="11" fill="#161C23" stroke="#262F3A"/><path d="M11 14H28L15 34H33" stroke="#22C55E" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 14H33V34" stroke="#F3F5F7" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    const html = `<!DOCTYPE html><html lang="fa" dir="rtl"><head><meta charset="UTF-8"><title>رزومه ورزشی ${player.fullName} | ZGoal</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
    <style>
    *{box-sizing:border-box;font-family:'Vazirmatn',Vazirmatn,Tahoma,sans-serif !important}
    body{font-family:'Vazirmatn',Vazirmatn,Tahoma,sans-serif;padding:28px;color:#111;max-width:780px;margin:0 auto}
    .top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #16A34A;padding-bottom:14px;margin-bottom:18px}
    .brand{display:flex;flex-direction:column;align-items:flex-end;gap:2px}
    .brand-row{display:flex;align-items:center;gap:8px;direction:ltr}
    .brand-text{font-size:20px;font-weight:900;font-style:italic;color:#111827;letter-spacing:-0.02em}
    .brand-text span{color:#16A34A}
    .brand-sub{font-size:10px;color:#64748b}
    h1{margin:0;font-size:20px;font-weight:800} h2{font-size:14px;font-weight:800;margin:18px 0 8px;color:#16A34A}
    table{width:100%;border-collapse:collapse;font-size:12px;margin-bottom:10px}
    th,td{border:1px solid #cbd5e1;padding:8px 10px;text-align:right} th{background:#f1f5f9;font-weight:700}
    @media print{*{-webkit-print-color-adjust:exact;print-color-adjust:exact} button{display:none}}
    </style></head><body>
    <div class="top">
      <div>
        <h1>رزومه ورزشی: ${player.fullName}</h1>
        <div style="font-size:12px;color:#475569;margin-top:4px;">باشگاه فعلی: ${player.club} • ${player.leagueName}</div>
      </div>
      <div class="brand">
        <div class="brand-row">${logoSvg}<span class="brand-text">Z<span>Goal</span></span></div>
        <span class="brand-sub">زی‌گل • فوتبال پایه مشهد</span>
      </div>
    </div>
    <h2>۱. مشخصات فردی</h2>
    <table><tr><th>پست تخصصی</th><th>سن</th><th>شماره پیراهن</th><th>رده سنی</th><th>پای تخصصی</th><th>ملیت</th></tr><tr><td>${player.position}</td><td>${player.age}</td><td>${player.number}</td><td>${player.ageGroup}</td><td>${player.foot}</td><td>${player.nationality}</td></tr></table>
    <h2>۲. آمار فصل جاری (۱۴۰۴ - ۱۴۰۵)</h2>
    <table><tr><th>بازی‌ها</th><th>گل زده</th><th>پاس گل</th><th>کارت قرمز</th></tr><tr><td>${player.stats.matches}</td><td>${player.stats.goals}</td><td>${player.stats.assists}</td><td>${player.stats.redCards}</td></tr></table>
    <h2>۳. افتخارات و دستاوردها</h2>
    <table><tr><th>عنوان افتخار</th></tr>${player.honors.map((h) => `<tr><td>${h}</td></tr>`).join("")}</table>
    <h2>۴. سوابق باشگاهی</h2>
    <table><tr><th>دوره</th><th>باشگاه</th><th>جزئیات</th></tr>
    ${player.career.map((c) => `<tr><td>${c.season}</td><td>${c.club}</td><td>${c.note}</td></tr>`).join("")}</table>
    <button onclick="window.print()" style="margin-top:14px;padding:9px 18px;background:#16A34A;color:#fff;border:none;border-radius:6px;font-family:inherit;font-weight:700;cursor:pointer;">چاپ / ذخیره PDF</button>
    </body></html>`;
    const w = window.open("", "_blank");
    if (w) {
      w.document.write(html);
      w.document.close();
      const triggerPrint = () => {
        w.focus();
        w.print();
      };
      if (w.document.fonts && w.document.fonts.ready) {
        w.document.fonts.ready.then(() => setTimeout(triggerPrint, 150));
      } else {
        setTimeout(triggerPrint, 600);
      }
    }
  };

  return (
    <div className="pb-4">
      {/* Emerald Hero with Glassy Top Actions */}
      <div
        className="-mx-4 px-4 pb-5 pt-2.5 text-center"
        style={{ background: "radial-gradient(circle at 50% 20%, rgba(22,163,74,0.22) 0%, rgba(17,19,21,0) 72%)" }}
      >
        <div className="flex items-center justify-between pb-2 pt-1">
          <div className="flex items-center gap-2">
            <button
              onClick={downloadPlayerPDF}
              title="دانلود رزومه PDF"
              className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white/[0.07] text-zg-text backdrop-blur-md hover:bg-white/[0.14]"
            >
              <Download className="h-4 w-4" />
            </button>
            <button
              onClick={() => navigator.clipboard?.writeText(window.location.href)}
              title="اشتراک لینک پروفایل"
              className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white/[0.07] text-zg-text backdrop-blur-md hover:bg-white/[0.14]"
            >
              <Link2 className="h-4 w-4" />
            </button>
          </div>
          <Link
            href="/leagues"
            title="بازگشت"
            className="grid h-[34px] w-[34px] place-items-center rounded-full bg-white/[0.07] text-zg-text backdrop-blur-md hover:bg-white/[0.14]"
          >
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mx-auto mb-2.5 grid h-[72px] w-[72px] place-items-center rounded-full border-2 border-white/15 bg-zg-surface">
          <User className="h-10 w-10 text-zg-muted" />
        </div>
        <h1 className="text-lg font-extrabold">{player.fullName}</h1>
        <div className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-zg-muted">
          <ClubCrest teamName={player.club} size={22} />
          <strong className="text-zg-text">{player.club}</strong>
          <span>({player.leagueName})</span>
        </div>
      </div>

      {/* Tabs */}
      <div className="-mx-4 mb-3.5 flex justify-around border-b border-zg-line px-4">
        <button
          onClick={() => setTab("overview")}
          className={`border-b-2 py-2.5 text-[13px] font-bold ${tab === "overview" ? "border-zg-green text-zg-text" : "border-transparent text-zg-muted"}`}
        >
          نمای کلی و آمار
        </button>
        <button
          onClick={() => setTab("gallery")}
          className={`inline-flex items-center gap-1.5 border-b-2 py-2.5 text-[13px] font-bold ${tab === "gallery" ? "border-zg-green text-zg-text" : "border-transparent text-zg-muted"}`}
        >
          <Camera className="h-3.5 w-3.5" />
          <span>آلبوم عکس شخصی ({player.photos.length})</span>
        </button>
      </div>

      {tab === "overview" && (
        <div>
          {/* 3x2 Centered Bio Table */}
          <div className="mb-3.5 overflow-hidden rounded-md border border-zg-line bg-zg-surface">
            <div className="border-b border-zg-line px-4 py-3 text-xs font-extrabold">مشخصات فردی</div>
            <div className="grid grid-cols-3 gap-x-3 gap-y-5 px-4 pb-4 pt-4 text-center">
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-[10px] text-zg-muted"><span>پست تخصصی</span></div>
                <span className="mt-1 text-xs font-extrabold">{player.position}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-[10px] text-zg-muted"><Calendar className="h-3 w-3" /><span>سن</span></div>
                <span className="mt-1 text-xs font-extrabold">{player.age}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-[10px] text-zg-muted"><Shirt className="h-3 w-3" /><span>شماره پیراهن</span></div>
                <span className="mt-1 text-xs font-extrabold">{player.number}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-[10px] text-zg-muted"><Clock className="h-3 w-3" /><span>رده سنی</span></div>
                <span className="mt-1 text-xs font-extrabold">{player.ageGroup}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-[10px] text-zg-muted"><span>پای تخصصی</span></div>
                <span className="mt-1 text-xs font-extrabold">{player.foot}</span>
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-1 text-[10px] text-zg-muted"><Globe className="h-3 w-3" /><span>ملیت</span></div>
                <span className="mt-1 flex items-center gap-1.5 text-xs font-extrabold">
                  <svg width="16" height="11" viewBox="0 0 16 11">
                    <rect width="16" height="3.6" fill="#16A34A" />
                    <rect y="3.6" width="16" height="3.8" fill="#F8FAFC" />
                    <rect y="7.4" width="16" height="3.6" fill="#EF4444" />
                  </svg>
                  {player.nationality}
                </span>
              </div>
            </div>
          </div>

          {/* Season Stats with Floating Short Dividers (No Yellow Cards) */}
          <div className="mb-3.5 overflow-hidden rounded-md border border-zg-line bg-zg-surface">
            <div className="flex items-center justify-between border-b border-zg-line px-4 py-3 text-xs font-extrabold">
              <span>آمار فصل جاری</span>
              <span className="text-[11px] font-semibold text-zg-muted">۱۴۰۴ / ۱۴۰۵</span>
            </div>
            <div className="grid grid-cols-4 px-2 py-2.5 text-center">
              <div className="relative py-2 after:absolute after:bottom-[22%] after:left-0 after:top-[22%] after:w-px after:bg-zg-line">
                <span className="block text-lg font-black text-zg-green">{player.stats.matches}</span>
                <span className="mt-0.5 block text-[10.5px] text-zg-muted">بازی‌ها</span>
              </div>
              <div className="relative py-2 after:absolute after:bottom-[22%] after:left-0 after:top-[22%] after:w-px after:bg-zg-line">
                <span className="block text-lg font-black text-zg-green">{player.stats.goals}</span>
                <span className="mt-0.5 block text-[10.5px] text-zg-muted">گل زده</span>
              </div>
              <div className="relative py-2 after:absolute after:bottom-[22%] after:left-0 after:top-[22%] after:w-px after:bg-zg-line">
                <span className="block text-lg font-black text-zg-green">{player.stats.assists}</span>
                <span className="mt-0.5 block text-[10.5px] text-zg-muted">پاس گل</span>
              </div>
              <div className="py-2">
                <span className="block text-lg font-black text-zg-red">{player.stats.redCards}</span>
                <span className="mt-0.5 block text-[10.5px] text-zg-muted">کارت قرمز</span>
              </div>
            </div>
          </div>

          {/* Honors */}
          <div className="mb-3.5 overflow-hidden rounded-md border border-zg-line bg-zg-surface">
            <div className="px-4 pb-2 pt-3.5 text-xs font-extrabold">افتخارات و دستاوردها</div>
            <div className="pb-2">
              {player.honors.map((h, i) => (
                <div key={h} className="flex items-center gap-2.5 px-4 py-2 text-[11.5px]">
                  {i === 0 ? <Trophy className="h-3.5 w-3.5 text-zg-muted" /> : i === 1 ? <Award className="h-3.5 w-3.5 text-zg-muted" /> : <Star className="h-3.5 w-3.5 text-zg-muted" />}
                  <span>{h}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Career History with Club Borders */}
          <div className="mb-3.5 overflow-hidden rounded-md border border-zg-line bg-zg-surface">
            <div className="px-4 pb-2 pt-3.5 text-xs font-extrabold">سوابق باشگاهی</div>
            {player.career.map((c) => (
              <div key={c.season} className="flex items-center justify-between border-b border-zg-line px-4 py-2.5 text-[11.5px] last:border-none">
                <div className="flex items-center gap-2">
                  <ClubCrest teamName={c.club} size={22} />
                  <div>
                    <strong>{c.club}</strong> <span className="text-[10.5px] text-zg-muted">{c.note}</span>
                  </div>
                </div>
                <span dir="ltr" className="text-[10.5px] text-zg-muted">{c.season}</span>
              </div>
            ))}
          </div>

          <div className="py-1 text-center text-[10px] text-zg-muted">ZGoal - زی‌گل • پلتفرم فوتبال پایه</div>
        </div>
      )}

      {tab === "gallery" && (
        <div>
          <div className="mb-3 flex items-center justify-between text-[11px] text-zg-muted">
            <span>عکس‌های شخصی {player.fullName}</span>
            <span>واترمارک مرکزی ZGoal</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {player.photos.map((ph) => {
              const sel = hasPhoto(ph.code);
              return (
                <button
                  key={ph.id}
                  onClick={() => togglePhoto(ph.code, `عکس شخصی ${player.fullName}`)}
                  className={`relative aspect-[4/3] overflow-hidden rounded-md bg-zg-surface ${
                    sel ? "border-2 border-zg-green" : "border border-zg-line"
                  }`}
                >
                  <img src={ph.previewUrl} alt={ph.code} className="h-full w-full object-cover brightness-90" />
                  <span className="pointer-events-none absolute inset-0 grid -rotate-12 place-items-center text-xl font-black tracking-widest text-white/30">
                    ZGoal
                  </span>
                  {sel && (
                    <span className="absolute left-2 top-2 grid h-5 w-5 place-items-center rounded bg-zg-green text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                  )}
                  <span dir="ltr" className="absolute bottom-1.5 right-1.5 rounded border border-white/10 bg-[#14171A]/90 px-2 py-0.5 text-[11px] font-bold">
                    {ph.code}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="sticky bottom-[70px] mt-4 flex items-center justify-between rounded-md border border-zg-green bg-zg-surface p-3 shadow-xl">
            <div>
              <div className="text-[11px] text-zg-muted">{items.length} عکس انتخاب شده</div>
              <div className="text-[15px] font-black text-zg-green">{formatToman(total)}</div>
            </div>
            <a href={tgUrl} target="_blank" rel="noreferrer" className="rounded-md bg-zg-green px-3.5 py-2 text-xs font-extrabold text-white">
              خرید عکس‌ها در تلگرام
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
