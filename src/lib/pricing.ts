export const FIRST_PHOTO_PRICE = 70_000;
export const EXTRA_PHOTO_PRICE = 60_000;

/**
 * Tiered ZGoal photo pricing:
 * 1 photo = 70,000 Toman
 * Each additional photo = 60,000 Toman (10,000 Toman discount per extra photo)
 */
export function calculateTieredPhotoPrice(count: number): number {
  if (count <= 0) return 0;
  return FIRST_PHOTO_PRICE + (count - 1) * EXTRA_PHOTO_PRICE;
}

export function calculateTieredDiscount(count: number): number {
  if (count <= 1) return 0;
  return (count - 1) * (FIRST_PHOTO_PRICE - EXTRA_PHOTO_PRICE);
}

export function formatToman(amount: number): string {
  return `${amount.toLocaleString("fa-IR")} تومان`;
}

export function buildTelegramCheckoutUrl(params: {
  matchTitle: string;
  photoCodes: string[];
  supportUsername?: string;
}): string {
  const username = params.supportUsername || process.env.NEXT_PUBLIC_TELEGRAM_SUPPORT || "ZGoalSupport";
  const total = calculateTieredPhotoPrice(params.photoCodes.length);
  const message =
    params.photoCodes.length > 0
      ? `سلام، سفارش خرید عکس از زی‌گل:\nمسابقه: ${params.matchTitle}\nکد عکس‌ها: ${params.photoCodes.join("، ")}\nمبلغ نهایی: ${formatToman(total)}`
      : "سلام، درباره خرید عکس از زی‌گل سوال داشتم.";
  return `https://t.me/${username}?text=${encodeURIComponent(message)}`;
}
