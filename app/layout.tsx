import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "أدوات النص العربي — Alawasoft",
  description: "أدوات مجانية للنص العربي، تعمل داخل متصفحك.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900">{children}</body>
    </html>
  );
}
