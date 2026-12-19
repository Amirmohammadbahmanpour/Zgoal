import Link from "next/link";
import { MATCHES } from "@/lib/data";
import { ClubCrest } from "@/components/ClubCrest";

export default function MatchesPage() {
  const ordered = [
    ...MATCHES.filter((m) => m.status === "live"),
    ...MATCHES.filter((m) => m.status !== "live")
  ];

  return (
    <div className="py-4">
      <h1 className="mb-3 text-[15px] font-extrabold">برنامه و نتایج مسابقات</h1>
      <div>
        {ordered.map((m) => (
          <Link
            key={m.id}
            href={`/matches/${m.slug}`}
            className="flex items-center justify-between border-b border-zg-line py-3.5"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2.5 text-[13px] font-bold">
              <ClubCrest teamName={m.homeTeam} />
              <span className="truncate">{m.homeTeam}</span>
            </div>
            <div className="min-w-[96px] text-center">
              <div className="text-[17px] font-black" dir="ltr">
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
    </div>
  );
}
