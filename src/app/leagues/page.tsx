"use client";

import { useState } from "react";
import Link from "next/link";
import { Share2 } from "lucide-react";
import { AGE_GROUP_LABELS, LEADERBOARDS, MATCHES, STANDINGS } from "@/lib/data";
import { AgeGroupSlug } from "@/lib/types";
import { ClubCrest } from "@/components/ClubCrest";

export default function LeaguesPage() {
  const [ageGroup, setAgeGroup] = useState<AgeGroupSlug>("u15");
  const [mainTab, setMainTab] = useState<"standings" | "fixtures" | "stats">("standings");
  const [statsTab, setStatsTab] = useState<"scorers" | "assists" | "red">("scorers");

  const rows = STANDINGS[ageGroup];
  const lb = LEADERBOARDS[ageGroup][statsTab];
  const ageMatches = MATCHES.filter((m) => m.ageGroup === ageGroup);

  return (
    <div className="pb-4">
      <div className="mb-3 mt-4 flex items-center justify-between">
        <h1 className="text-[15px] font-extrabold">جدول مسابقات • {AGE_GROUP_LABELS[ageGroup]}</h1>
        <button
          onClick={() => navigator.clipboard?.writeText(window.location.href)}
          className="grid h-8 w-8 place-items-center rounded-md border border-transparent text-zg-text hover:border-zg-line hover:bg-zg-surface"
          title="اشتراک"
        >
          <Share2 className="h-4 w-4" />
        </button>
      </div>

      {/* Real Age Group Filter */}
      <div className="mb-2 flex gap-2">
        {(["u14", "u15", "u21"] as AgeGroupSlug[]).map((ag) => (
          <button
            key={ag}
            onClick={() => setAgeGroup(ag)}
            className={`rounded-full border px-3 py-1 text-xs font-semibold ${
              ageGroup === ag ? "border-zg-green bg-zg-green text-white" : "border-zg-line bg-zg-surface text-zg-muted"
            }`}
          >
            {AGE_GROUP_LABELS[ag]}
          </button>
        ))}
      </div>

      {/* Main Tabs */}
      <div className="flex justify-around border-b border-zg-line">
        {[
          { id: "standings", label: "جدول رده‌بندی" },
          { id: "fixtures", label: "نتایج و برنامه‌ها" },
          { id: "stats", label: "آمار بازیکنان" }
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setMainTab(t.id as typeof mainTab)}
            className={`border-b-2 py-2.5 text-[13px] font-bold ${
              mainTab === t.id ? "border-zg-green text-zg-text" : "border-transparent text-zg-muted"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {mainTab === "standings" && (
        <div>
          <div className="-mx-4 overflow-x-auto">
            <table className="w-full border-collapse text-[11.5px]">
              <thead>
                <tr className="border-b border-zg-line bg-zg-bg text-[10px] text-zg-muted">
                  <th className="py-2.5 pr-4 text-right font-bold">رتبه | تیم</th>
                  <th className="px-1.5 py-2.5 text-center">بازی</th>
                  <th className="px-1.5 py-2.5 text-center">برد</th>
                  <th className="px-1.5 py-2.5 text-center">مساوی</th>
                  <th className="px-1.5 py-2.5 text-center">باخت</th>
                  <th className="px-1.5 py-2.5 text-center">تفاضل</th>
                  <th className="py-2.5 pl-4 text-center">امتیاز</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr
                    key={r.team}
                    className={`border-b border-zg-line ${r.zone === "promo" ? "bg-zg-green/10" : ""}`}
                  >
                    <td className="py-2.5 pr-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-extrabold ${
                            r.zone === "promo"
                              ? "bg-zg-green text-white"
                              : r.zone === "rel"
                              ? "bg-red-500/20 text-red-400"
                              : "text-zg-muted"
                          }`}
                        >
                          {r.pos}
                        </span>
                        <ClubCrest teamName={r.team} size={22} />
                        <strong className="text-xs">{r.team}</strong>
                      </div>
                    </td>
                    <td className="px-1.5 text-center">{r.played}</td>
                    <td className="px-1.5 text-center">{r.won}</td>
                    <td className="px-1.5 text-center">{r.drawn}</td>
                    <td className="px-1.5 text-center">{r.lost}</td>
                    <td className="px-1.5 text-center" dir="ltr">{r.gd}</td>
                    <td className={`pl-4 text-center font-black ${r.zone === "promo" ? "text-zg-green" : "text-zg-text"}`}>
                      {r.pts}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 flex gap-4 rounded-md border border-zg-line bg-zg-surface px-3.5 py-3 text-[11px] text-zg-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zg-green" /> صعود به مرحله کشوری
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-zg-red" /> سقوط
            </span>
          </div>
        </div>
      )}

      {mainTab === "fixtures" && (
        <div>
          {ageMatches.map((m) => (
            <Link
              key={m.id}
              href={`/matches/${m.slug}`}
              className="flex items-center justify-between border-b border-zg-line py-3.5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 text-[13px] font-bold">
                <ClubCrest teamName={m.homeTeam} />
                <span className="truncate">{m.homeTeam}</span>
              </div>
              <div className="min-w-[90px] text-center">
                <div className="text-base font-black" dir="ltr">{m.homeScore} - {m.awayScore}</div>
                <div className="text-[10px] text-zg-muted">{m.dateLabel}</div>
              </div>
              <div className="flex min-w-0 flex-1 items-center justify-end gap-2 text-left text-[13px] font-bold">
                <span className="truncate">{m.awayTeam}</span>
                <ClubCrest teamName={m.awayTeam} />
              </div>
            </Link>
          ))}
        </div>
      )}

      {mainTab === "stats" && (
        <div>
          <div className="flex justify-around border-b border-zg-line">
            {[
              { id: "scorers", label: "گلزنان" },
              { id: "assists", label: "پاسورها" },
              { id: "red", label: "کارت قرمز" }
            ].map((st) => (
              <button
                key={st.id}
                onClick={() => setStatsTab(st.id as typeof statsTab)}
                className={`border-b-2 py-2.5 text-xs font-bold ${
                  statsTab === st.id ? "border-zg-green text-zg-text" : "border-transparent text-zg-muted"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {lb.length >= 3 && (
            <div className="my-3 grid grid-cols-[1fr_1.15fr_1fr] items-end gap-1.5 rounded-md border border-zg-line bg-zg-surface px-2.5 pb-3.5 pt-4 text-center">
              {[
                { entry: lb[1], rank: "۲", bg: "#CBD5E1", first: false },
                { entry: lb[0], rank: "۱", bg: "#FACC15", first: true },
                { entry: lb[2], rank: "۳", bg: "#D97706", first: false }
              ].map((item) => (
                <Link
                  key={item.rank}
                  href={`/players/${item.entry.playerId}`}
                  className="flex flex-col items-center"
                >
                  <div
                    className={`relative mb-2 grid place-items-center rounded-full border-2 bg-zg-bg font-extrabold ${
                      item.first ? "h-14 w-14 border-yellow-400 text-sm" : "h-11 w-11 border-zg-line text-xs"
                    }`}
                  >
                    {item.entry.name.slice(0, 2)}
                    <span
                      style={{ backgroundColor: item.bg }}
                      className="absolute -left-1 -top-1 grid h-[18px] w-[18px] place-items-center rounded-full text-[10px] font-black text-black"
                    >
                      {item.rank}
                    </span>
                  </div>
                  <div className="text-[11.5px] font-extrabold">{item.entry.name}</div>
                  <div className="mt-0.5 text-[10px] text-zg-muted">{item.entry.club}</div>
                  <div className="mt-1 text-xs font-black text-zg-green">{item.entry.valueLabel}</div>
                  <div className="text-[9.5px] text-zg-muted">{item.entry.played} بازی</div>
                </Link>
              ))}
            </div>
          )}

          <div className="flex justify-between border-b border-zg-line py-2 text-[10px] text-zg-muted">
            <span>رتبه | بازیکن / تیم</span>
            <div className="flex gap-6">
              <span>بازی</span>
              <span>آمار</span>
            </div>
          </div>

          {lb.slice(3).map((pl, idx) => (
            <Link
              key={`${pl.name}-${idx}`}
              href={`/players/${pl.playerId}`}
              className="flex items-center justify-between border-b border-zg-line py-2.5 text-xs"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-4 font-bold text-zg-muted">{idx + 4}</span>
                <ClubCrest teamName={pl.club} size={22} />
                <div>
                  <strong>{pl.name}</strong>
                  <div className="text-[10px] text-zg-muted">{pl.club}</div>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <span className="text-zg-muted">{pl.played}</span>
                <strong className="min-w-[44px] text-left">{pl.valueLabel}</strong>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
