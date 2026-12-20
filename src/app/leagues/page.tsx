"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ChevronLeft,
  Crown,
  Play,
  Search,
  Share2,
  SlidersHorizontal,
  User,
  X
} from "lucide-react";
import { AGE_GROUP_LABELS, LEADERBOARDS, MATCHES, SAMPLE_PHOTOS, STANDINGS } from "@/lib/data";
import { AgeGroupSlug } from "@/lib/types";
import { ClubCrest } from "@/components/ClubCrest";

function toFaDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

const STATS_COLUMN_LABELS: Record<"scorers" | "assists" | "red", string> = {
  scorers: "گل",
  assists: "پاس",
  red: "کارت"
};

const AGE_CARDS: {
  slug: AgeGroupSlug;
  title: string;
  subtitle: string;
  meta: string;
  badge?: string;
  image: string;
  featured?: boolean;
}[] = [
  {
    slug: "u14",
    title: "رده زیر ۱۴ سال",
    subtitle: "نونهالان • متولدین ۱۳۸۹ به بعد",
    meta: "۱۲ تیم • ۱۴۴ مسابقه • آلبوم عکس اختصاصی",
    image: SAMPLE_PHOTOS[0]
  },
  {
    slug: "u15",
    title: "رده زیر ۱۵ سال",
    subtitle: "نوجوانان • متولدین ۱۳۸۸ به بعد",
    meta: "۱۴ تیم • ۱۸۲ مسابقه • ۴۱۵+ آلبوم عکس",
    badge: "محبوب‌ترین / فصل جاری",
    image: SAMPLE_PHOTOS[1],
    featured: true
  },
  {
    slug: "u21",
    title: "رده امید (زیر ۲۱ سال)",
    subtitle: "جوانان و امید • متولدین ۱۳۸۳ به بعد",
    meta: "۱۰ تیم • ۹۰ مسابقه • گالری اختصاصی",
    image: SAMPLE_PHOTOS[2]
  }
];

export default function LeaguesPage() {
  const [selectedAge, setSelectedAge] = useState<AgeGroupSlug | null>(null);
  const [mainTab, setMainTab] = useState<"standings" | "fixtures" | "stats">("standings");
  const [statsTab, setStatsTab] = useState<"scorers" | "assists" | "red">("scorers");
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = useMemo(() => {
    const q = searchQuery.trim();
    if (!q) return { players: [], teams: [] };

    const playersMap = new Map<string, { playerId: string; name: string; club: string; age: AgeGroupSlug }>();
    (["u14", "u15", "u21"] as AgeGroupSlug[]).forEach((ag) => {
      LEADERBOARDS[ag].scorers.forEach((p) => {
        if (p.name.includes(q) || p.club.includes(q)) {
          playersMap.set(p.playerId, { playerId: p.playerId, name: p.name, club: p.club, age: ag });
        }
      });
    });

    const teamsList: { team: string; age: AgeGroupSlug; pts: number }[] = [];
    (["u14", "u15", "u21"] as AgeGroupSlug[]).forEach((ag) => {
      STANDINGS[ag].forEach((r) => {
        if (r.team.includes(q)) {
          teamsList.push({ team: r.team, age: ag, pts: r.pts });
        }
      });
    });

    return {
      players: Array.from(playersMap.values()).slice(0, 6),
      teams: teamsList.slice(0, 6)
    };
  }, [searchQuery]);

  if (!selectedAge) {
    return (
      <div className="space-y-3.5 pb-6 pt-4">
        <div>
          <h1 className="text-[16px] font-extrabold text-white">انتخاب رده سنی مسابقات</h1>
          <p className="mt-1 text-[11px] text-zg-muted">
            رده سنی مورد نظر خود را برای مشاهده نتایج، آمار و آلبوم‌ها انتخاب کنید
          </p>
        </div>

        <div className="space-y-3">
          {AGE_CARDS.map((card) => (
            <button
              key={card.slug}
              type="button"
              onClick={() => {
                setSelectedAge(card.slug);
                setMainTab("standings");
              }}
              className={`group relative block w-full overflow-hidden rounded-2xl border text-right transition-all ${
                card.featured
                  ? "border-[#10B981]/50 shadow-lg shadow-[#10B981]/10"
                  : "border-white/15 hover:border-[#10B981]/60"
              }`}
            >
              <div className="relative h-[142px] w-full">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={card.image}
                  alt={card.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090E12] via-[#090E12]/65 to-[#090E12]/20" />

                {card.badge && (
                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm">
                    {card.badge}
                  </span>
                )}

                <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2">
                  <div>
                    <h2 className="text-[16px] font-black text-white">{card.title}</h2>
                    <span className="mt-1 inline-block rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/90 backdrop-blur-sm">
                      {card.subtitle}
                    </span>
                    <div className="mt-1.5 text-[10px] text-zg-muted">{card.meta}</div>
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-bold text-[#10B981]">
                    <span className="grid h-4 w-4 place-items-center rounded-full border border-[#10B981]/60">
                      <Play className="h-2 w-2 fill-current" />
                    </span>
                    <span>ورود به مسابقات</span>
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Direct Team/Player Search */}
        {!searchOpen ? (
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#10171D] py-3 text-xs font-bold text-white/90 transition-colors hover:border-[#10B981]/50"
          >
            <Search className="h-4 w-4 text-zg-muted" />
            <span>جستجوی مستقیم تیم یا بازیکن</span>
          </button>
        ) : (
          <div className="space-y-2 rounded-xl border border-white/10 bg-[#10171D] p-3">
            <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-[#0A1015] px-2.5 py-2">
              <Search className="h-4 w-4 text-zg-muted" />
              <input
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="نام بازیکن یا تیم (مثلاً آریا مشهد یا امیررضا)..."
                className="w-full bg-transparent text-xs text-white outline-none placeholder:text-zg-muted"
              />
              <button
                type="button"
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery("");
                }}
                className="text-zg-muted hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {searchQuery.trim() && (
              <div className="space-y-1 text-xs">
                {searchResults.players.map((p) => (
                  <Link
                    key={p.playerId}
                    href={`/players/${p.playerId}`}
                    className="flex items-center justify-between rounded-lg px-2.5 py-2 hover:bg-white/5"
                  >
                    <span className="font-bold text-white">{p.name}</span>
                    <span className="text-[10px] text-[#10B981]">
                      {p.club} • {AGE_GROUP_LABELS[p.age]}
                    </span>
                  </Link>
                ))}
                {searchResults.teams.map((t) => (
                  <button
                    key={`${t.age}-${t.team}`}
                    type="button"
                    onClick={() => {
                      setSelectedAge(t.age);
                      setMainTab("standings");
                    }}
                    className="flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-right hover:bg-white/5"
                  >
                    <span className="font-bold text-white">{t.team}</span>
                    <span className="text-[10px] text-zg-muted">
                      جدول {AGE_GROUP_LABELS[t.age]} • {toFaDigits(t.pts)} امتیاز
                    </span>
                  </button>
                ))}
                {searchResults.players.length === 0 && searchResults.teams.length === 0 && (
                  <p className="py-2 text-center text-[11px] text-zg-muted">موردی یافت نشد.</p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  const rows = STANDINGS[selectedAge];
  const lb = LEADERBOARDS[selectedAge][statsTab];
  const ageMatches = MATCHES.filter((m) => m.ageGroup === selectedAge);

  const headerTitle =
    mainTab === "stats"
      ? `آمار ${statsTab === "scorers" ? "گلزنان" : statsTab === "assists" ? "پاسورها" : "کارت قرمز"} • ${AGE_GROUP_LABELS[selectedAge]}`
      : `جدول مسابقات • ${AGE_GROUP_LABELS[selectedAge]}`;

  return (
    <div className="pb-5">
      {/* Top Header */}
      <div className="mb-3 mt-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedAge(null)}
            aria-label="بازگشت به انتخاب رده سنی"
            className="grid h-8 w-8 place-items-center rounded-full text-white/90 hover:bg-white/5"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <h1 className="text-[15px] font-extrabold text-white">{headerTitle}</h1>
        </div>
        <button
          type="button"
          onClick={() => navigator.clipboard?.writeText(window.location.href)}
          className="grid h-8 w-8 place-items-center rounded-lg border border-transparent text-white/80 hover:border-white/10 hover:bg-white/5"
          title={mainTab === "stats" ? "فیلتر" : "اشتراک"}
        >
          {mainTab === "stats" ? <SlidersHorizontal className="h-4 w-4" /> : <Share2 className="h-4 w-4" />}
        </button>
      </div>

      {/* Main Tabs (without age-group pill buttons) */}
      <div className="flex justify-around border-b border-white/10">
        {[
          { id: "standings", label: "جدول رده‌بندی" },
          { id: "fixtures", label: "نتایج و برنامه‌ها" },
          { id: "stats", label: "آمار بازیکنان" }
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setMainTab(t.id as typeof mainTab)}
            className={`border-b-2 py-2.5 text-[13px] font-bold transition-colors ${
              mainTab === t.id ? "border-[#10B981] text-white" : "border-transparent text-zg-muted hover:text-white/80"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Standings Tab */}
      {mainTab === "standings" && (
        <div>
          <div className="-mx-4 overflow-x-auto bg-[#0B1116]">
            <table className="w-full border-collapse text-[11.5px]">
              <thead>
                <tr className="border-b border-white/10 bg-[#0E151B] text-[10px] text-zg-muted">
                  <th className="py-2.5 pr-4 text-right font-bold">رتبه | تیم</th>
                  <th className="px-1.5 py-2.5 text-center font-semibold">بازی</th>
                  <th className="px-1.5 py-2.5 text-center font-semibold">برد</th>
                  <th className="px-1.5 py-2.5 text-center font-semibold">مساوی</th>
                  <th className="px-1.5 py-2.5 text-center font-semibold">باخت</th>
                  <th className="px-1.5 py-2.5 text-center font-semibold">تفاضل</th>
                  <th className="py-2.5 pl-4 text-center font-semibold">امتیاز</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr
                    key={r.team}
                    className={`border-b border-white/5 ${
                      r.zone === "promo" ? "bg-[#0E261C]" : "hover:bg-white/[0.02]"
                    }`}
                  >
                    <td className="py-2.5 pr-4">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-extrabold ${
                            r.zone === "promo"
                              ? "bg-[#10B981] text-white"
                              : r.zone === "rel"
                              ? "border border-red-500/30 bg-red-500/15 text-red-400"
                              : "text-zg-muted"
                          }`}
                        >
                          {toFaDigits(r.pos)}
                        </span>
                        <ClubCrest teamName={r.team} size={22} />
                        <div className="min-w-0">
                          <strong className="block truncate text-xs text-white">{r.team}</strong>
                          {r.zone === "promo" && (
                            <span className="block text-[9.5px] text-zg-muted">میزبان / آکادمی</span>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-1.5 text-center text-white/90">{toFaDigits(r.played)}</td>
                    <td className="px-1.5 text-center text-white/90">{toFaDigits(r.won)}</td>
                    <td className="px-1.5 text-center text-white/90">{toFaDigits(r.drawn)}</td>
                    <td className="px-1.5 text-center text-white/90">{toFaDigits(r.lost)}</td>
                    <td className="px-1.5 text-center text-white/90" dir="ltr">
                      {toFaDigits(r.gd)}
                    </td>
                    <td
                      className={`pl-4 text-center font-black ${
                        r.zone === "promo" ? "text-[#10B981]" : "text-white"
                      }`}
                    >
                      {toFaDigits(r.pts)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex gap-5 rounded-xl border border-white/10 bg-[#10171D] px-4 py-3 text-[11px] text-zg-muted">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#10B981]" /> صعود به مرحله کشوری
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-red-500" /> سقوط
            </span>
          </div>
        </div>
      )}

      {/* Fixtures Tab */}
      {mainTab === "fixtures" && (
        <div>
          {ageMatches.map((m) => (
            <Link
              key={m.id}
              href={`/matches/${m.slug}`}
              className="flex items-center justify-between border-b border-white/10 py-3.5"
            >
              <div className="flex min-w-0 flex-1 items-center gap-2 text-[13px] font-bold">
                <ClubCrest teamName={m.homeTeam} />
                <span className="truncate">{m.homeTeam}</span>
              </div>
              <div className="min-w-[90px] text-center">
                <div className="text-base font-black" dir="ltr">
                  {toFaDigits(m.homeScore)} - {toFaDigits(m.awayScore)}
                </div>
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

      {/* Player Stats / Top Scorers Tab */}
      {mainTab === "stats" && (
        <div>
          <div className="flex justify-around border-b border-white/10">
            {[
              { id: "scorers", label: "گلزنان" },
              { id: "assists", label: "پاسورها" },
              { id: "red", label: "کارت قرمز" }
            ].map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => setStatsTab(st.id as typeof statsTab)}
                className={`border-b-2 py-2.5 text-xs font-bold transition-colors ${
                  statsTab === st.id
                    ? "border-[#10B981] text-white"
                    : "border-transparent text-zg-muted hover:text-white/80"
                }`}
              >
                {st.label}
              </button>
            ))}
          </div>

          {/* Top 3 Podium Card */}
          {lb.length >= 3 && (
            <div className="my-3.5 grid grid-cols-[1fr_1.15fr_1fr] items-end gap-2 rounded-xl border border-white/10 bg-[#10171D] px-3 pb-4 pt-5 text-center">
              {[
                { entry: lb[1], rank: "۲", badgeBg: "#CBD5E1", ring: "border-slate-300/70", first: false },
                { entry: lb[0], rank: "۱", badgeBg: "#FACC15", ring: "border-[#FACC15]", first: true },
                { entry: lb[2], rank: "۳", badgeBg: "#D97706", ring: "border-amber-600/80", first: false }
              ].map((item) => (
                <Link
                  key={item.rank}
                  href={`/players/${item.entry.playerId}`}
                  className="group flex flex-col items-center"
                >
                  {item.first && <Crown className="mb-1 h-4 w-4 text-[#FACC15]" />}
                  <div
                    className={`relative mb-2 grid place-items-center rounded-full border-2 bg-[#16212A] font-extrabold text-white transition-transform group-hover:scale-105 ${
                      item.first ? `h-14 w-14 text-sm ${item.ring}` : `h-11 w-11 text-xs ${item.ring}`
                    }`}
                  >
                    <User className={item.first ? "h-6 w-6 text-white/85" : "h-5 w-5 text-white/75"} />
                    <span
                      style={{ backgroundColor: item.badgeBg }}
                      className="absolute -left-1 -top-1 grid h-[18px] w-[18px] place-items-center rounded-full text-[10px] font-black text-black shadow"
                    >
                      {item.rank}
                    </span>
                  </div>
                  <div className="text-[11.5px] font-extrabold text-white group-hover:text-[#10B981]">
                    {item.entry.name}
                  </div>
                  <div className="mt-0.5 text-[10px] text-zg-muted">{item.entry.club}</div>
                  <div className="mt-1 text-xs font-black text-[#10B981]">{item.entry.valueLabel}</div>
                  <div className="text-[9.5px] text-zg-muted">{toFaDigits(item.entry.played)} بازی</div>
                </Link>
              ))}
            </div>
          )}

          {/* Ranks 4+ List */}
          <div className="flex justify-between border-b border-white/10 py-2 text-[10px] text-zg-muted">
            <span>رتبه | بازیکن / تیم</span>
            <div className="flex gap-7 pl-1">
              <span>بازی</span>
              <span>{STATS_COLUMN_LABELS[statsTab]}</span>
            </div>
          </div>

          <div className="divide-y divide-white/5">
            {lb.slice(3).map((pl, idx) => (
              <Link
                key={`${pl.playerId}-${idx}`}
                href={`/players/${pl.playerId}`}
                className="flex items-center justify-between py-2.5 text-xs transition-colors hover:bg-white/[0.03]"
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-4 text-center font-bold text-zg-muted">{toFaDigits(idx + 4)}</span>
                  <div className="relative grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-[#16212A]">
                    <User className="h-4 w-4 text-white/80" />
                    <span className="absolute -bottom-0.5 -left-0.5 rounded-full bg-[#0B1116] p-0.5">
                      <ClubCrest teamName={pl.club} size={12} />
                    </span>
                  </div>
                  <div>
                    <strong className="block text-[12px] text-white">{pl.name}</strong>
                    <div className="text-[10px] text-zg-muted">{pl.club}</div>
                  </div>
                </div>
                <div className="flex items-center gap-6 pl-1">
                  <span className="text-zg-muted">{toFaDigits(pl.played)}</span>
                  <strong className="min-w-[44px] text-left text-white">{pl.valueLabel}</strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
