import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nemara — فروشگاه‌ساز و بازار قالب",
  description: "ساخت فروشگاه، انتخاب قالب و مدیریت کسب‌وکار آنلاین با نمارا",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
