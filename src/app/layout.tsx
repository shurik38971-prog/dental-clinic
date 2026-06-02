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
  title: "Aura Dental — Премиальная стоматология в Москве",
  description:
    "Современная стоматологическая клиника с индивидуальным подходом. Имплантация, эстетика, лечение без боли. Запишитесь на консультацию.",
  keywords: [
    "стоматология",
    "имплантация",
    "отбеливание зубов",
    "стоматолог Москва",
    "эстетическая стоматология",
  ],
  openGraph: {
    title: "Aura Dental — Премиальная стоматология",
    description: "Здоровая улыбка начинается с доверия. Запишитесь на консультацию.",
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
