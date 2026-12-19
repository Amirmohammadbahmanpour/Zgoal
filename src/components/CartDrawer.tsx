"use client";

import { X } from "lucide-react";
import { useCart } from "./CartContext";
import { buildTelegramCheckoutUrl, calculateTieredDiscount, calculateTieredPhotoPrice, formatToman } from "@/lib/pricing";

export function CartDrawer() {
  const { items, isOpen, closeCart, togglePhoto, clearCart } = useCart();
  if (!isOpen) return null;

  const total = calculateTieredPhotoPrice(items.length);
  const discount = calculateTieredDiscount(items.length);
  const matchTitle = items[0]?.matchTitle || "مسابقات فوتبال پایه مشهد";
  const tgUrl = buildTelegramCheckoutUrl({
    matchTitle,
    photoCodes: items.map((i) => i.code)
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeCart();
      }}
    >
      <div className="w-full max-w-[412px] rounded-t-lg border-t border-zg-line bg-zg-surface p-4">
        <div className="mb-3 flex items-center justify-between border-b border-zg-line pb-3">
          <strong className="text-sm font-extrabold">سبد خرید عکس ({items.length})</strong>
          <button onClick={closeCart} className="grid h-8 w-8 place-items-center rounded border border-zg-line text-zg-muted">
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="mb-3 text-[11px] text-zg-muted">
          عکس اول ۷۰٬۰۰۰ تومان و هر عکس اضافی ۶۰٬۰۰۰ تومان (۱۰٬۰۰۰ تومان تخفیف پلکانی)
        </p>

        {items.length === 0 ? (
          <div className="py-8 text-center text-xs text-zg-muted">هنوز عکسی انتخاب نشده است.</div>
        ) : (
          <div className="mb-4 max-h-52 space-y-2 overflow-y-auto">
            {items.map((item) => (
              <div key={item.code} className="flex items-center justify-between rounded border border-zg-line bg-zg-bg px-3 py-2 text-xs">
                <div>
                  <strong dir="ltr">{item.code}</strong>
                  <span className="mr-2 text-[11px] text-zg-muted">{item.matchTitle}</span>
                </div>
                <button
                  onClick={() => togglePhoto(item.code, item.matchTitle)}
                  className="text-[11px] font-bold text-red-400"
                >
                  حذف
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="mb-3 space-y-1 border-t border-zg-line pt-3 text-xs">
          {discount > 0 && (
            <div className="flex justify-between text-zg-muted">
              <span>تخفیف پلکانی:</span>
              <span className="text-zg-green">{formatToman(discount)}</span>
            </div>
          )}
          <div className="flex justify-between text-sm font-black">
            <span>مبلغ نهایی:</span>
            <span className="text-zg-green">{formatToman(total)}</span>
          </div>
        </div>

        <div className="flex gap-2">
          {items.length > 0 && (
            <button onClick={clearCart} className="rounded border border-zg-line px-3 py-2.5 text-xs font-bold text-zg-muted">
              پاک کردن
            </button>
          )}
          <a
            href={tgUrl}
            target="_blank"
            rel="noreferrer"
            className="flex-1 rounded bg-zg-green py-2.5 text-center text-xs font-extrabold text-white"
          >
            نهایی کردن خرید در تلگرام
          </a>
        </div>
      </div>
    </div>
  );
}
