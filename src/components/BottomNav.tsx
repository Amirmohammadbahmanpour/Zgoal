"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Home, Images, MoreHorizontal, Trophy } from "lucide-react";

const TABS = [
  { href: "/", label: "خانه", icon: Home },
  { href: "/matches", label: "مسابقات", icon: Trophy },
  { href: "/albums", label: "آلبوم‌ها", icon: Images },
  { href: "/leagues", label: "آمار و لیگ‌ها", icon: BarChart3 },
  { href: "/more", label: "بیشتر", icon: MoreHorizontal }
];

export function BottomNav() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <nav className="fixed bottom-0 left-1/2 z-40 w-full max-w-[412px] -translate-x-1/2 border-x border-t border-zg-line bg-[#111315]/95 backdrop-blur-md">
      <div className="grid grid-cols-5 px-1 py-1.5">
        {TABS.map((tab) => {
          const active = tab.href === "/" ? pathname === "/" : pathname?.startsWith(tab.href);
          const Icon = tab.icon;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={`flex flex-col items-center gap-1 py-1.5 text-[11px] font-semibold ${
                active ? "text-zg-green" : "text-zg-muted"
              }`}
            >
              <Icon className="h-[19px] w-[19px]" />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
