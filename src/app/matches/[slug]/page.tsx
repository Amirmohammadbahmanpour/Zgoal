"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowRight, Camera, Check, ChevronLeft, Clock, Share2, ShoppingBag } from "lucide-react";
import { MATCHES } from "@/lib/data";
import { ClubCrest } from "@/components/ClubCrest";
import { useCart } from "@/components/CartContext";
import { buildTelegramCheckoutUrl, calculateTieredPhotoPrice, formatToman } from "@/lib/pricing";

export default function MatchDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const match = MATCHES.find((m) => m.slug === slug) || MATCHES[1];
  const [tab, setTab] = useState<"events" | "photos" | "stats">("events");
  const { items, togglePhoto, hasPhoto } = useCart();

  const matchTitle = `${match.homeTeam} - ${match.awayTeam}`;
  const goalEvents = match.events.filter((e) => e.type === "goal");
  const firstHalfEvents = match.events.filter((e) => e.half === 1);
  const secondHalfEvents = match.events.filter((e) => e.half === 2);

  const total = calculateTieredPhotoPrice(items.length);
  const tgUrl = buildTelegramCheckoutUrl({
    matchTitle,
    photoCodes: items.map((i) => i.code)
  });

  const BallIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#16A34A" strokeWidth="1.9">
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="12 7 15.5 9.8 14.2 14 9.8 14 8.5 9.8" fill="#16A34A" stroke="none" />
    </svg>
  );

  const RedCardIcon = () => (
    <svg width="11" height="14" viewBox="0 0 12 16">
      <rect x="1" y="1" width="10" height="14" rx="1.8" fill="#EF4444" />
    </svg>
  );

  const SubIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 16l-4-4 4-4" stroke="#22C55E" />
      <path d="M3 12h12" stroke="#22C55E" />
      <path d="M17 8l4 4-4 4" stroke="#EF4444" />
      <path d="M21 12H9" stroke="#EF4444" />
    </svg>
  );

  const renderEventRow = (ev: (typeof match.events)[number]) => {
    const icon = ev.type === "goal" ? <BallIcon /> : ev.type === "red_card" ? <RedCardIcon /> : <SubIcon />;
    const nameNode = ev.playerId ? (
      <Link href={`/players/${ev.playerId}`} className="font-bold underline decoration-zg-line underline-offset-4">
        {ev.type === "sub" ? `ورود: ${ev.playerName}` : ev.playerName}
      </Link>
    ) : (
      <strong className="font-bold">{ev.type === "sub" ? `ورود: ${ev.playerName}` : ev.playerName}</strong>
    );

    return (
      <div key={ev.id} className="relative z-10 mb-4 grid grid-cols-[1fr_44px_1fr] items-center">
        <div className="flex items-center justify-end gap-2 text-left text-xs">
          {ev.side === "home" && (
            <>
              <div>
                {nameNode}
                {ev.assistName && <div className="text-[10px] text-zg-muted">پاس گل: {ev.assistName}</div>}
                {ev.subOutName && <div className="text-[10px] text-zg-muted">خروج: {ev.subOutName}</div>}
              </div>
              {icon}
              <span className="h-[1.5px] w-2.5 shrink-0 bg-zg-line" />
            </>
          )}
        </div>

        <div
          dir="ltr"
          className="mx-auto grid h-6 w-8 place-items-center rounded-full border border-zg-line bg-zg-surface text-[10px] font-bold text-zg-muted"
        >
          {ev.minute}&apos;
        </div>

        <div className="flex items-center justify-start gap-2 text-right text-xs">
          {ev.side === "away" && (
            <>
              <span className="h-[1.5px] w-2.5 shrink-0 bg-zg-line" />
              {icon}
              <div>
                {nameNode}
                {ev.assistName && <div className="text-[10px] text-zg-muted">پاس گل: {ev.assistName}</div>}
              </div>
            </>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="pb-4">
      <div className="-mx-4 flex items-center justify-between px-4 py-3 text-[11px] text-zg-muted">
        <Link href="/" className="grid h-8 w-8 place-items-center rounded-md border border-transparent text-zg-text hover:border-zg-line hover:bg-zg-surface">
          <ArrowRight className="h-[18px] w-[18px]" />
        </Link>
        <span>{match.leagueName} • {match.dateLabel}</span>
        <button
          onClick={() => navigator.clipboard?.writeText(window.location.href)}
          className="grid h-8 w-8 place-items-center rounded-md border border-transparent text-zg-text hover:border-zg-line hover:bg-zg-surface"
          title="اشتراک لینک"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>

      {/* Connected Scoreboard + 90-Min Goal-Only Bar */}
      <div className="mb-3 overflow-hidden rounded-md border border-zg-line bg-zg-surface">
        <div className="flex items-center justify-between px-3.5 py-4 text-center">
          <div className="flex w-[34%] flex-col items-center gap-1.5 text-[13px] font-extrabold">
            <ClubCrest teamName={match.homeTeam} />
            <span>{match.homeTeam}</span>
          </div>
          <div>
            <div className="text-[28px] font-black tracking-widest" dir="ltr">
              {match.homeScore} - {match.awayScore}
            </div>
            <span className="mt-1 inline-block rounded bg-zg-green/15 px-2.5 py-0.5 text-[10px] font-bold text-zg-green">
              {match.status === "live" ? `زنده • ${match.minute}'` : "پایان بازی"}
            </span>
          </div>
          <div className="flex w-[34%] flex-col items-center gap-1.5 text-[13px] font-extrabold">
            <ClubCrest teamName={match.awayTeam} />
            <span>{match.awayTeam}</span>
          </div>
        </div>

        <div className="border-t border-zg-line px-3.5 pb-11 pt-9" dir="ltr">
          <div className="relative mx-1.5 h-[2px] bg-zg-line">
            <span className="absolute -top-4 left-1/2 -translate-x-1/2 text-[9px] font-bold text-zg-muted">HT</span>
            <span className="absolute -top-4 right-0 text-[9px] font-bold text-zg-muted">FT</span>
            {goalEvents.map((g) => {
              const leftPct = Math.min(95, Math.max(5, (g.minute / 90) * 100));
              const up = g.side === "home";
              return (
                <div
                  key={g.id}
                  style={{ left: `${leftPct}%` }}
                  className={`absolute flex -translate-x-1/2 flex-col items-center ${
                    up ? "bottom-0 flex-col-reverse" : "top-0 flex-col"
                  }`}
                >
                  <div className={`w-[1.5px] bg-zg-line ${up ? "h-[18px]" : "h-[22px]"}`} />
                  <BallIcon />
                  <span dir="rtl" className="my-0.5 whitespace-nowrap text-[8.5px] text-zg-muted">
                    {g.minute}&apos; {g.playerName.split(" ").slice(-1)[0]}
                  </span>
                </div>
              );
            })}
          </div>
          <div className="mt-1.5 flex justify-between px-0.5 text-[8.5px] text-zg-muted">
            <span>0&apos;</span><span>15&apos;</span><span>30&apos;</span><span>45&apos;</span><span>60&apos;</span><span>75&apos;</span><span>90&apos;</span>
          </div>
        </div>
      </div>

      {/* 3 Clean Tabs */}
      <div className="flex justify-around border-b border-zg-line">
        <button
          onClick={() => setTab("events")}
          className={`border-b-2 py-2.5 text-[13px] font-bold ${tab === "events" ? "border-zg-green text-zg-text" : "border-transparent text-zg-muted"}`}
        >
          وقایع بازی
        </button>
        <button
          onClick={() => setTab("photos")}
          className={`inline-flex items-center gap-1.5 border-b-2 py-2.5 text-[13px] font-bold ${tab === "photos" ? "border-zg-green text-zg-text" : "border-transparent text-zg-muted"}`}
        >
          <Camera className="h-3.5 w-3.5" />
          <span>آلبوم عکس ({match.albumCountLabel})</span>
        </button>
        <button
          onClick={() => setTab("stats")}
          className={`border-b-2 py-2.5 text-[13px] font-bold ${tab === "stats" ? "border-zg-green text-zg-text" : "border-transparent text-zg-muted"}`}
        >
          آمار و ترکیب
        </button>
      </div>

      {tab === "events" && (
        <div>
          <div className="relative py-4 before:absolute before:bottom-0 before:left-1/2 before:top-0 before:w-[1.5px] before:-translate-x-1/2 before:bg-zg-line">
            {firstHalfEvents.map(renderEventRow)}

            <div className="relative z-10 mb-3.5 flex items-center gap-2.5 before:h-px before:flex-1 before:bg-zg-line after:h-px after:flex-1 after:bg-zg-line">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zg-line bg-zg-surface px-3 py-1 text-[10px] font-bold text-zg-muted">
                <Clock className="h-3 w-3" /> نیمه اول • <span dir="ltr">1 - 1</span>
              </span>
            </div>

            {secondHalfEvents.map(renderEventRow)}

            <div className="relative z-10 flex items-center gap-2.5 before:h-px before:flex-1 before:bg-zg-line after:h-px after:flex-1 after:bg-zg-line">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zg-line bg-zg-surface px-3 py-1 text-[10px] font-bold text-zg-muted">
                <Clock className="h-3 w-3" /> پایان بازی • <span dir="ltr">{match.homeScore} - {match.awayScore}</span>
              </span>
            </div>
          </div>

          {/* Bottom Album CTA Card */}
          <div className="mt-2 rounded-md border border-zg-line bg-zg-surface p-3">
            <div className="flex items-center justify-between">
              <strong className="text-[13px]">
                آلبوم عکس مسابقه <span className="font-normal text-zg-muted">({match.albumCountLabel} عکس)</span>
              </strong>
              <button onClick={() => setTab("photos")} className="flex items-center gap-1 text-xs font-bold text-zg-green">
                <span>مشاهده همه</span>
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
            </div>
            <div className="my-2.5 grid grid-cols-4 gap-1.5">
              {match.photos.slice(0, 4).map((ph) => (
                <img key={ph.id} src={ph.previewUrl} alt={ph.code} className="aspect-[4/3] w-full rounded border border-zg-line object-cover" />
              ))}
            </div>
            <button
              onClick={() => setTab("photos")}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-zg-green py-2.5 text-xs font-extrabold text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>خرید عکس‌های باکیفیت بدون واترمارک</span>
            </button>
          </div>
        </div>
      )}

      {tab === "photos" && (
        <div className="mt-3.5">
          <div className="mb-3 flex items-center justify-between text-[11px] text-zg-muted">
            <span>واترمارک مرکزی ZGoal</span>
            <span>عکس اول ۷۰ت • هر عکس اضافه ۶۰ت</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            {match.photos.map((ph) => {
              const sel = hasPhoto(ph.code);
              return (
                <button
                  key={ph.id}
                  onClick={() => togglePhoto(ph.code, matchTitle)}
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
              نهایی کردن خرید در تلگرام
            </a>
          </div>
        </div>
      )}

      {tab === "stats" && (
        <div className="mt-3">
          {[
            { label: "مالکیت توپ", h: `${match.stats.possessionHome}%`, a: `${100 - match.stats.possessionHome}%`, p: match.stats.possessionHome },
            { label: "شوت در چارچوب", h: String(match.stats.shotsHome), a: String(match.stats.shotsAway), p: Math.round((match.stats.shotsHome / (match.stats.shotsHome + match.stats.shotsAway)) * 100) },
            { label: "کرنر", h: String(match.stats.cornersHome), a: String(match.stats.cornersAway), p: Math.round((match.stats.cornersHome / (match.stats.cornersHome + match.stats.cornersAway)) * 100) }
          ].map((s) => (
            <div key={s.label} className="border-b border-zg-line py-3 last:border-none">
              <div className="mb-1.5 flex justify-between text-xs font-bold">
                <span>{s.h}</span>
                <span className="font-normal text-zg-muted">{s.label}</span>
                <span>{s.a}</span>
              </div>
              <div className="flex h-1.5 overflow-hidden rounded-sm bg-zg-surface">
                <div style={{ width: `${s.p}%` }} className="h-full bg-zg-green" />
                <div style={{ width: `${100 - s.p}%` }} className="h-full bg-gray-600" />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
