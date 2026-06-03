"use client";

import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/AnimatedSection";
import { highlights, siteConfig } from "@/lib/data";
import { motion } from "framer-motion";
import { CheckCircle2, Sparkles } from "lucide-react";
import Image from "next/image";

const trustPoints = [
  "Индивидуальный подход",
  "Прозрачный план лечения",
  "Комфорт для пациента",
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-24 md:pt-28">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-light/40 via-cream to-cream" />
        <div className="absolute -right-1/4 top-0 h-[800px] w-[800px] rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute -left-1/4 bottom-0 h-[600px] w-[600px] rounded-full bg-emerald-100/50 blur-3xl" />
      </div>

      <div className="container-wide section-padding !pb-16 !pt-8">
        <FadeIn delay={0.05}>
          <div className="mb-8 rounded-2xl border border-accent/15 bg-white/80 px-4 py-3 backdrop-blur-sm md:px-5">
            <p className="text-center text-xs leading-relaxed text-ink-muted md:text-sm">
              {siteConfig.portfolioDisclaimer}
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-border bg-white px-3 py-1 text-[11px] font-medium text-ink-muted"
                  >
                    {tech}
                  </span>
                ),
              )}
            </div>
          </div>
        </FadeIn>

        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <FadeIn delay={0.1}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-light/60 px-4 py-1.5">
                <Sparkles className="h-3.5 w-3.5 text-accent" />
                <span className="text-xs font-medium text-accent">
                  Демо-проект для портфолио
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <h1 className="text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-ink md:text-5xl lg:text-6xl xl:text-7xl">
                Улыбка, которой{" "}
                <span className="gradient-text">можно доверять</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.3}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-muted md:text-lg">
                Концепт премиального сайта стоматологической клиники: спокойная
                подача, понятная структура услуг и акцент на комфорте пациента.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button href={siteConfig.bookingHref} size="lg" showArrow>
                  Пример формы записи
                </Button>
                <a
                  href="#services"
                  className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  Посмотреть структуру сайта →
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.5}>
              <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-6">
                {trustPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-sm text-ink-muted"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-accent" />
                    {point}
                  </li>
                ))}
              </ul>
            </FadeIn>
          </div>

          <FadeIn delay={0.3} direction="left" className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-ink/10 md:aspect-[3/4]">
              <Image
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=900&q=80"
                alt="Пример интерьера стоматологического кабинета — демо-изображение"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="absolute -bottom-6 -left-4 rounded-2xl border border-border bg-white p-5 shadow-xl md:-left-8"
            >
              <p className="text-sm font-semibold text-ink">
                Команда специалистов
              </p>
              <p className="text-xs text-ink-muted">
                Пример блока доверия
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -right-4 top-8 rounded-2xl border border-border bg-white p-4 shadow-xl md:-right-8"
            >
              <p className="text-sm font-semibold text-ink">
                Современное оборудование
              </p>
              <p className="text-xs text-ink-muted">
                Акцент на технологичность
              </p>
            </motion.div>
          </FadeIn>
        </div>

        <FadeIn delay={0.6}>
          <div className="mt-20 grid grid-cols-2 gap-6 border-t border-border pt-12 md:grid-cols-4">
            {highlights.map((item) => (
              <div key={item.title} className="text-center md:text-left">
                <p className="text-base font-semibold tracking-tight text-ink md:text-lg">
                  {item.title}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
