import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  subsets: ["latin", "cyrillic"],
  variable: "--font-geist-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aura Dental — Концепт сайта стоматологии | Портфолио",
  description:
    "Демонстрационный лендинг премиальной стоматологической клиники. Концепт для портфолио веб-разработчика — не сайт реальной клиники.",
  keywords: [
    "стоматология",
    "лендинг",
    "портфолио",
    "Next.js",
    "веб-разработка",
  ],
  openGraph: {
    title: "Aura Dental — Концепт для портфолио",
    description:
      "Демонстрационный проект: премиальный лендинг стоматологической клиники.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={geistSans.variable}>
      <body className="font-sans">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
