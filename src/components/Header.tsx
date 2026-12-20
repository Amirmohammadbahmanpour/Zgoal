"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";
import { NavDrawer } from "./NavDrawer";

export function Header() {
  const { items, openCart } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 h-[60px] border-b border-zg-line bg-[#111315]/95 backdrop-blur-md">
        <div className="relative flex h-full items-center justify-between px-4">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="منو"
            className="grid h-9 w-9 place-items-center rounded-md border border-transparent text-zg-text hover:border-zg-line hover:bg-zg-surface"
          >
            <Menu className="h-5 w-5" />
          </button>

        <Link
          href="/"
          dir="ltr"
          className="absolute left-1/2 flex -translate-x-1/2 flex-col items-center justify-center text-center"
        >
          <svg
            style={{ direction: "ltr" }}
            width="126"
            height="32"
            viewBox="0 0 170 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="42" height="42" x="2" y="3" rx="11" fill="#161C23" stroke="#262F3A" />
            <path d="M11 14H28L15 34H33" stroke="#22C55E" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M28 14H33V34" stroke="#F3F5F7" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <text
              x="54"
              y="31"
              textAnchor="start"
              fill="#F3F5F7"
              fontWeight="900"
              fontSize="23"
              fontStyle="italic"
            >
              Z<tspan fill="#22C55E">Goal</tspan>
            </text>
          </svg>
          <span dir="rtl" className="mt-0.5 text-[10px] text-zg-muted">
            فوتبال پایه مشهد
          </span>
        </Link>

        <div className="flex items-center gap-1">
          <Link
            href="/leagues"
            aria-label="جستجو و آمار"
            className="grid h-9 w-9 place-items-center rounded-md border border-transparent text-zg-text hover:border-zg-line hover:bg-zg-surface"
          >
            <Search className="h-[18px] w-[18px]" />
          </Link>
          <button
            onClick={openCart}
            aria-label="سبد خرید عکس"
            className="relative grid h-9 w-9 place-items-center rounded-md border border-transparent text-zg-text hover:border-zg-line hover:bg-zg-surface"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {items.length > 0 && (
              <span className="absolute left-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded bg-zg-green px-1 text-[10px] font-extrabold text-white">
                {items.length}
              </span>
            )}
          </button>
          </div>
        </div>
      </header>
      <NavDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
