"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Camera, Check, Clock } from "lucide-react";
import { MATCHES } from "@/lib/data";
import { ClubCrest } from "@/components/ClubCrest";

const DATE_TABS = [
  { id: "10", day: "دوشنبه", date: "۱۰ آذر", matchKey: "۱۰ آذر" },
  { id: "12", day: "چهارشنبه", date: "۱۲ آذر", matchKey: "۱۲ آذر" },
  { id: "13", day: "پنجشنبه", date: "۱۳ آذر (امروز)", matchKey: "all" },
  { id: "14", day: "جمعه", date: "۱۴ آذر", matchKey: "۱۴ آذر" },
  { id: "15", day: "شنبه", date: "۱۵ آذر", matchKey: "۱۵ آذر" }
];

export default function MatchesPage() {
  const [selectedDateId, setSelectedDateId] = useState("13");

  const activeDate = DATE_TABS.find((d) => d.id === selectedDateId) || DATE_TABS[2];
  const filteredMatches =
    activeDate.matchKey === "all"
      ? MATCHES
      : MATCHES.filter((m) => m.dateLabel.includes(activeDate.matchKey));

  const liveMatches = filteredMatches.filter((m) => m.status === "live");
  const scheduledMatches = filteredMatches.filter((m) => m.status === "scheduled");
  const finishedMatches = filteredMatches.filter((m) => m.status === "finished");

  return (
    <div className="space-y-4 pb-6 pt-3">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Link
          href="/"
          aria-label="بازگشت"
          className="grid h-8 w-8 place-items-center rounded-full text-white/90 hover:bg-white/5"
        >
          <ArrowRight className="h-4 w-4" />
        </Link>
        <h1 className="text-[15px] font-extrabold text-white">برنامه و نتایج مسابقات</h1>
      </div>

      {/* Horizontal Date Strip */}
      <div className="-mx-4 flex items-center justify-between gap-1 overflow-x-auto border-b border-white/10 px-4">
        {DATE_TABS.map((tab) => {
          const active = tab.id === selectedDateId;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedDateId(tab.id)}
              className={`shrink-0 border-b-2 px-2.5 pb-2.5 pt-1.5 text-center transition-colors ${
                active
                  ? "border-[#10B981] bg-[#10B981]/10 text-[#10B981]"
                  : "border-transparent text-zg-muted hover:text-white"
              }`}
            >
              <span className="block text-[11px] font-bold">{tab.day}</span>
              <span className="mt-0.5 block text-[10px] opacity-85">{tab.date}</span>
            </button>
          );
        })}
      </div>

      {filteredMatches.length === 0 && (
        <div className="rounded-2xl border border-white/10 bg-[#10171D] py-10 text-center text-xs text-zg-muted">
          مسابقه‌ای برای این تاریخ ثبت نشده است.
        </div>
      )}

      {/* Section 1: Live Matches */}
      {liveMatches.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center gap-3">
            <span className="shrink-0 text-[11px] font-bold text-zg-muted">بازی زنده</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {liveMatches.map((m) => (
            <Link
              key={m.id}
              href={`/matches/${m.slug}`}
              className="relative block overflow-hidden rounded-2xl border border-[#10B981]/60 bg-gradient-to-l from-[#0E261C] via-[#10171D] to-[#10171D] p-3.5 shadow-lg shadow-[#10B981]/10 transition-colors hover:border-[#10B981]"
            >
              <span className="absolute bottom-3 right-0 top-3 w-1 rounded-l bg-[#10B981]" />
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <ClubCrest teamName={m.homeTeam} size={28} />
                  <div className="min-w-0">
                    <strong className="block truncate text-[12.5px] font-extrabold text-white">
                      {m.homeTeam}
                    </strong>
                    <span className="mt-1 inline-block rounded bg-white/10 px-2 py-0.5 text-[9.5px] font-semibold text-white/85">
                      درحال برگزاری
                    </span>
                  </div>
                </div>

                <div className="shrink-0 text-center">
                  <div dir="ltr" className="text-[19px] font-black tracking-tight text-white">
                    {m.homeScore} - {m.awayScore}
                  </div>
                  <div className="mt-0.5 flex items-center justify-center gap-1 text-[11px] font-extrabold text-[#10B981]">
                    <span>{m.minute || 64}&apos;</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
                  </div>
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-end gap-2 text-left">
                  <strong className="truncate text-[12.5px] font-extrabold text-white">{m.awayTeam}</strong>
                  <ClubCrest teamName={m.awayTeam} size={28} />
                </div>
              </div>
            </Link>
          ))}
        </section>
      )}

      {/* Section 2: Upcoming / Scheduled Matches */}
      {scheduledMatches.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center gap-3">
            <span className="shrink-0 text-[11px] font-bold text-zg-muted">بازی‌های آینده / برگزار نشده</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {scheduledMatches.map((m) => (
            <Link
              key={m.id}
              href={`/matches/${m.slug}`}
              className="block rounded-2xl border border-white/10 bg-[#10171D] p-3.5 transition-colors hover:border-[#10B981]/50"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <ClubCrest teamName={m.homeTeam} size={28} />
                  <div className="min-w-0">
                    <strong className="block truncate text-[12.5px] font-extrabold text-white">
                      {m.homeTeam}
                    </strong>
                    <span className="mt-1 inline-block rounded bg-white/5 px-2 py-0.5 text-[9.5px] text-zg-muted">
                      ساعت بازی: ۱۶:۰۰
                    </span>
                  </div>
                </div>

                <div className="shrink-0 text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#10B981]/30 bg-[#0E261C] px-3 py-1 text-xs font-extrabold text-white">
                    <span>16:00</span>
                    <Clock className="h-3.5 w-3.5 text-[#10B981]" />
                  </span>
                  <div className="mt-1 text-[10px] text-zg-muted">پنجشنبه ۱۳ آذر</div>
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-end gap-2 text-left">
                  <strong className="truncate text-[12.5px] font-extrabold text-white">{m.awayTeam}</strong>
                  <ClubCrest teamName={m.awayTeam} size={28} />
                </div>
              </div>
            </Link>
          ))}
        </section>
      )}

      {/* Section 3: Finished Matches */}
      {finishedMatches.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center gap-3">
            <span className="shrink-0 text-[11px] font-bold text-zg-muted">بازی‌های پایان‌یافته</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          {finishedMatches.map((m, idx) => (
            <Link
              key={m.id}
              href={`/matches/${m.slug}`}
              className="block rounded-2xl border border-white/10 bg-[#10171D] p-3.5 transition-colors hover:border-white/25"
            >
              <div className="flex items-center justify-between gap-2 pb-2.5">
                <div className="flex min-w-0 flex-1 items-center gap-2">
                  <ClubCrest teamName={m.homeTeam} size={28} />
                  <strong className="truncate text-[12.5px] font-extrabold text-white">{m.homeTeam}</strong>
                </div>

                <div className="shrink-0 text-center">
                  <div dir="ltr" className="text-[18px] font-black text-white">
                    {m.homeScore} - {m.awayScore}
                  </div>
                  <span
                    className={`mt-1 inline-flex items-center gap-1 rounded px-2 py-0.5 text-[9.5px] font-semibold ${
                      idx === 0 ? "bg-[#0E261C] text-[#10B981]" : "bg-white/5 text-zg-muted"
                    }`}
                  >
                    {idx === 0 && <Check className="h-2.5 w-2.5" />}
                    <span>{idx === 0 ? "نتیجه نهایی" : "پایان بازی"}</span>
                  </span>
                </div>

                <div className="flex min-w-0 flex-1 items-center justify-end gap-2 text-left">
                  <strong className="truncate text-[12.5px] font-extrabold text-white">{m.awayTeam}</strong>
                  <ClubCrest teamName={m.awayTeam} size={28} />
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-white/5 pt-2 text-[10px] text-zg-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Camera className="h-3.5 w-3.5" />
                  <span>آلبوم عکس ({m.albumCountLabel})</span>
                </span>
                <span>{m.dateLabel}</span>
              </div>
            </Link>
          ))}
        </section>
      )}
    </div>
  );
}
