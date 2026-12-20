"use client";

import { useState } from "react";
import Link from "next/link";
import { Camera, ChevronLeft, Clock, Images, Newspaper } from "lucide-react";
import { MATCHES, NEWS_ITEMS } from "@/lib/data";
import { AgeGroupSlug } from "@/lib/types";
import { ClubCrest } from "@/components/ClubCrest";

const AGE_TABS: { id: "all" | AgeGroupSlug; label: string }[] = [
  { id: "all", label: "همه" },
  { id: "u14", label: "زیر ۱۴ سال" },
  { id: "u15", label: "زیر ۱۵ سال" },
  { id: "u21", label: "امید" }
];

export default function HomePage() {
  const [ageFilter, setAgeFilter] = useState<"all" | AgeGroupSlug>("all");

  const filtered = ageFilter === "all" ? MATCHES : MATCHES.filter((m) => m.ageGroup === ageFilter);
  const ordered = [
    ...filtered.filter((m) => m.status === "live"),
    ...filtered.filter((m) => m.status !== "live")
  ];

  return (
    <div>
      {/* Editorial Age Filter Tabs */}
      <div className="flex gap-5 overflow-x-auto border-b border-zg-line pt-1">
        {AGE_TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setAgeFilter(t.id)}
            className={`whitespace-nowrap border-b-2 py-2.5 text-[13px] font-bold ${
              ageFilter === t.id ? "border-zg-green text-zg-text" : "border-transparent text-zg-muted"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Matches List: Live first, Archive below */}
      <div>
        {ordered.map((m) => (
          <Link
            key={m.id}
            href={`/matches/${m.slug}`}
            className="flex items-center justify-between border-b border-zg-line py-3.5 transition-colors hover:bg-white/[0.02]"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5 text-[13px] font-bold">
              <ClubCrest teamName={m.homeTeam} />
              <span className="truncate">{m.homeTeam}</span>
            </div>

            <div className="min-w-[96px] text-center">
              <div className="text-[17px] font-black tracking-wider" dir="ltr">
                {m.homeScore} - {m.awayScore}
              </div>
              <div className={`mt-0.5 text-[10px] ${m.status === "live" ? "font-bold text-zg-green" : "text-zg-muted"}`}>
                {m.dateLabel}
              </div>
            </div>

            <div className="flex min-w-0 flex-1 items-center justify-end gap-2.5 text-left text-[13px] font-bold">
              <span className="truncate">{m.awayTeam}</span>
              <ClubCrest teamName={m.awayTeam} />
            </div>
          </Link>
        ))}
      </div>

      {/* Section 2: Captionless Photo Albums Showcase */}
      <div className="mb-3.5 mt-7 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-[15px] font-extrabold">
          <Images className="h-[18px] w-[18px] text-zg-green" />
          <span>آلبوم عکس مسابقات</span>
        </h2>
        <Link href="/albums" className="flex items-center gap-1 text-xs font-bold text-zg-green">
          <span>مشاهده همه</span>
          <ChevronLeft className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-3 gap-3 border-b border-zg-line pb-6 pt-0.5">
        {MATCHES.slice(0, 3).map((m) => (
          <Link
            key={m.id}
            href={`/matches/${m.slug}?tab=photos`}
            className="relative aspect-square overflow-hidden rounded-md border border-zg-line bg-zg-surface"
          >
            <img src={m.coverUrl} alt={`${m.homeTeam} - ${m.awayTeam}`} className="h-full w-full object-cover" />
            <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded border border-white/10 bg-[#14171A]/90 px-1.5 py-0.5 text-[10px] font-bold">
              <Camera className="h-3 w-3" />
              {m.albumCountLabel}
            </span>
          </Link>
        ))}
      </div>

      {/* Section 3: Hot News & Announcements */}
      <div id="news" className="mb-3.5 mt-7 flex items-center justify-between scroll-mt-20">
        <h2 className="flex items-center gap-2 text-[15px] font-extrabold">
          <Newspaper className="h-[18px] w-[18px] text-zg-green" />
          <span>اخبار و اطلاعیه‌ها</span>
        </h2>
        <Link href="/matches" className="flex items-center gap-1 text-xs font-bold text-zg-green">
          <span>مشاهده همه</span>
          <ChevronLeft className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div>
        {NEWS_ITEMS.map((n) => (
          <div key={n.id} className="flex items-center gap-3 border-b border-zg-line py-3">
            <img
              src={n.imageUrl}
              alt={n.title}
              className="h-[58px] w-[86px] shrink-0 rounded-md border border-zg-line object-cover"
            />
            <div>
              <div className="text-[13px] font-bold leading-snug">{n.title}</div>
              <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-zg-muted">
                <Clock className="h-3 w-3" />
                <span>{n.dateLabel}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
