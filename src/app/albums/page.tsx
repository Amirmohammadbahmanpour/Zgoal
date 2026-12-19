import Link from "next/link";
import { Camera } from "lucide-react";
import { MATCHES } from "@/lib/data";

export default function AlbumsPage() {
  return (
    <div className="py-4">
      <h1 className="mb-4 text-[15px] font-extrabold">آرشیو آلبوم عکس مسابقات</h1>
      <div className="grid grid-cols-2 gap-3">
        {MATCHES.map((m) => (
          <Link
            key={m.id}
            href={`/matches/${m.slug}`}
            className="overflow-hidden rounded-md border border-zg-line bg-zg-surface"
          >
            <div className="relative aspect-[4/3]">
              <img src={m.coverUrl} alt={`${m.homeTeam} - ${m.awayTeam}`} className="h-full w-full object-cover" />
              <span className="absolute bottom-1.5 right-1.5 inline-flex items-center gap-1 rounded bg-[#14171A]/90 px-2 py-0.5 text-[10px] font-bold">
                <Camera className="h-3 w-3" />
                {m.albumCountLabel}
              </span>
            </div>
            <div className="p-2.5 text-xs font-bold">
              {m.homeTeam} - {m.awayTeam}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
