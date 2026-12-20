import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { CartDrawer } from "@/components/CartDrawer";

export const metadata: Metadata = {
  title: "ZGoal | زی‌گل — فوتبال پایه مشهد",
  description: "نتایج زنده، جدول رده‌بندی، آمار بازیکنان و آرشیو عکس مسابقات فوتبال پایه مشهد",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 48 48'%3E%3Crect width='48' height='48' rx='12' fill='%23161C23'/%3E%3Cpath d='M11 14H31L16 34H37' stroke='%2322C55E' stroke-width='4.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3Cpath d='M31 14H37V34' stroke='%23F3F5F7' stroke-width='3.5' stroke-linecap='round' stroke-linejoin='round' fill='none'/%3E%3C/svg%3E"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="flex min-h-screen justify-center bg-[#07090B] text-zg-text">
        <CartProvider>
          <div className="relative min-h-screen w-full max-w-[412px] border-x border-zg-line bg-zg-bg pb-20">
            <Header />
            <main className="px-4">{children}</main>
            <BottomNav />
            <CartDrawer />
          </div>
        </CartProvider>
      </body>
    </html>
  );
}
