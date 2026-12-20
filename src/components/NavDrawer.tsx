"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Camera,
  ChevronLeft,
  Home,
  Lock,
  Newspaper,
  Send,
  ShoppingCart,
  Sparkles,
  Trophy,
  User,
  X
} from "lucide-react";
import { useCart } from "./CartContext";

interface NavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

function SoccerBallIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <circle cx="12" cy="12" r="9.5" />
      <polygon points="12,7 16,10 14.5,14.8 9.5,14.8 8,10" />
      <line x1="12" y1="2.5" x2="12" y2="7" />
      <line x1="21" y1="9" x2="16" y2="10" />
      <line x1="17.5" y1="19.5" x2="14.5" y2="14.8" />
      <line x1="6.5" y1="19.5" x2="9.5" y2="14.8" />
      <line x1="3" y1="9" x2="8" y2="10" />
    </svg>
  );
}

const NAV_ITEMS = [
  { href: "/", label: "صفحه اصلی", icon: Home },
  { href: "/matches", label: "نتایج مسابقات", icon: SoccerBallIcon },
  { href: "/leagues", label: "جدول و آمار لیگ‌ها", icon: Trophy },
  { href: "/albums", label: "آرشیو عکس مسابقات", icon: Camera },
  { href: "/#news", label: "اخبار و اطلاعیه‌ها", icon: Newspaper },
  { href: "/more", label: "خدمات و پکیج‌ها", icon: Sparkles }
];

export function NavDrawer({ isOpen, onClose }: NavDrawerProps) {
  const pathname = usePathname();
  const { items, openCart } = useCart();

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const tgHandle = process.env.NEXT_PUBLIC_TELEGRAM_SUPPORT || "ZGoal_Support";
  const tgUrl = `https://t.me/${tgHandle.replace(/^@/, "")}`;
  const cartCountFa = items.length.toLocaleString("fa-IR");

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/#news") return false;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <div
      aria-hidden={!isOpen}
      className={`fixed inset-0 z-50 flex justify-center bg-black/65 backdrop-blur-[2px] transition-opacity duration-300 ease-out ${
        isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative h-full w-full max-w-[412px] overflow-hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <aside
          aria-label="منوی ناوبری"
          className={`flex h-full w-[312px] max-w-[85%] flex-col justify-between border-l border-white/10 bg-[#0F151A] text-zg-text shadow-2xl transition-transform duration-300 ease-out ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* Top Branding & User Card */}
          <div>
            <div className="flex items-center justify-between px-4 pb-3 pt-4">
              <div className="flex items-center gap-2.5">
                <div className="grid h-9 w-9 place-items-center rounded-lg border border-[#22C55E]/30 bg-[#13261D]">
                  <svg width="24" height="24" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M18 3L31 8.5V17.5C31 25.3 25.4 31.3 18 33.5C10.6 31.3 5 25.3 5 17.5V8.5L18 3Z"
                      stroke="#22C55E"
                      strokeWidth="2.4"
                      fill="#13261D"
                    />
                    <path
                      d="M11.5 13H24.5L12.5 23.5H24.5"
                      stroke="#22C55E"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <strong className="block text-sm font-extrabold leading-tight text-white">زی‌گل</strong>
                  <span className="block text-[10px] text-zg-muted">ZGoal • فوتبال پایه</span>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="بستن منو"
                className="grid h-8 w-8 place-items-center rounded-md text-zg-muted transition-colors hover:bg-white/5 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Guest User Card */}
            <div className="px-4 pb-3">
              <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#151D24] px-3.5 py-3">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-zg-muted">
                  <User className="h-[18px] w-[18px]" />
                </div>
                <div className="min-w-0">
                  <strong className="block text-[13px] font-bold text-white">کاربر مهمان</strong>
                  <span className="mt-1 inline-block rounded-full bg-white/5 px-2.5 py-0.5 text-[10px] text-zg-muted">
                    به زی‌گل خوش آمدید
                  </span>
                </div>
              </div>
            </div>

            {/* Menu List */}
            <nav className="mt-1 space-y-0.5">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = isRouteActive(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    className={`relative flex items-center justify-between px-4 py-2.5 text-[13px] transition-colors ${
                      active
                        ? "bg-[#22C55E]/10 font-bold text-[#22C55E]"
                        : "font-medium text-zg-text/90 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    {active && <span className="absolute right-0 top-1 bottom-1 w-1 rounded-l bg-[#22C55E]" />}
                    <span className="flex items-center gap-3">
                      <Icon className={`h-[18px] w-[18px] ${active ? "text-[#22C55E]" : "text-zg-muted"}`} />
                      <span>{item.label}</span>
                    </span>
                    <ChevronLeft className={`h-4 w-4 ${active ? "text-[#22C55E]" : "text-zg-muted/70"}`} />
                  </Link>
                );
              })}

              {/* Photo Cart Trigger */}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  openCart();
                }}
                className="flex w-full items-center justify-between px-4 py-2.5 text-[13px] font-medium text-zg-text/90 transition-colors hover:bg-white/5 hover:text-white"
              >
                <span className="flex items-center gap-3">
                  <ShoppingCart className="h-[18px] w-[18px] text-zg-muted" />
                  <span>سبد خرید عکس</span>
                </span>
                <span className="flex items-center gap-2">
                  {items.length > 0 && (
                    <span className="rounded-full bg-[#22C55E]/15 px-2 py-0.5 text-[11px] font-bold text-[#22C55E]">
                      ({cartCountFa})
                    </span>
                  )}
                  <ChevronLeft className="h-4 w-4 text-zg-muted/70" />
                </span>
              </button>

              {/* Admin Panel Link */}
              <Link
                href="/admin"
                onClick={onClose}
                className={`relative flex items-center justify-between px-4 py-2.5 text-[13px] transition-colors ${
                  isRouteActive("/admin")
                    ? "bg-[#22C55E]/10 font-bold text-[#22C55E]"
                    : "font-medium text-zg-text/90 hover:bg-white/5 hover:text-white"
                }`}
              >
                {isRouteActive("/admin") && (
                  <span className="absolute right-0 top-1 bottom-1 w-1 rounded-l bg-[#22C55E]" />
                )}
                <span className="flex items-center gap-3">
                  <Lock className={`h-[18px] w-[18px] ${isRouteActive("/admin") ? "text-[#22C55E]" : "text-zg-muted"}`} />
                  <span>ورود به پنل ادمین</span>
                </span>
                <ChevronLeft
                  className={`h-4 w-4 ${isRouteActive("/admin") ? "text-[#22C55E]" : "text-zg-muted/70"}`}
                />
              </Link>
            </nav>
          </div>

          {/* Bottom Telegram Support & Version */}
          <div className="space-y-3 px-4 pb-4 pt-3">
            <a
              href={tgUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#151D24] px-3.5 py-3 transition-colors hover:border-[#22C55E]/50"
            >
              <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/5 text-zg-muted">
                <Send className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <strong className="block text-[12px] font-bold text-white">پشتیبانی تلگرام</strong>
                <span dir="ltr" className="block text-[11px] font-semibold text-[#22C55E]">
                  @{tgHandle.replace(/^@/, "")}
                </span>
              </div>
            </a>

            <p className="text-center text-[10px] text-zg-muted/80">نسخه ۱.۴.۰ • زی‌گل (ZGoal)</p>
          </div>
        </aside>
      </div>
    </div>
  );
}
