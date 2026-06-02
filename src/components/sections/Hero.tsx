"use client";

import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/ui/AnimatedSection";
import { siteConfig, stats } from "@/lib/data";
import { motion } from "framer-motion";
import { CheckCircle2, Play } from "lucide-react";
import Image from "next/image";

const trustPoints = [
  "Бесплатная консультация",
  "Гарантия до 10 лет",
  "Без боли и страха",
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
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <FadeIn delay={0.1}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-light/60 px-4 py-1.5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span className="text-xs font-medium text-accent">
                  Запись открыта — ближайший слот завтра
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
                Премиальная стоматология для тех, кто ценит качество, комфорт
                и прозрачность. Индивидуальный план лечения с фиксированной
                стоимостью — без сюрпризов.
              </p>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
                <Button href={siteConfig.bookingHref} size="lg" showArrow>
                  Записаться на консультацию
                </Button>
                <button
                  type="button"
                  className="group inline-flex items-center gap-3 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white shadow-sm transition-shadow group-hover:shadow-md">
                    <Play className="h-4 w-4 fill-accent text-accent" />
                  </span>
                  Смотреть видео о клинике
                </button>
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
                alt="Современный кабинет стоматологической клиники Aura Dental"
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
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className="h-8 w-8 rounded-full border-2 border-white bg-accent-light"
                    />
                  ))}
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">15 000+</p>
                  <p className="text-xs text-ink-muted">довольных пациентов</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
              className="absolute -right-4 top-8 rounded-2xl border border-border bg-white p-4 shadow-xl md:-right-8"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-light">
                  <span className="text-lg">⭐</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">4.9 / 5.0</p>
                  <p className="text-xs text-ink-muted">рейтинг на Яндекс</p>
                </div>
              </div>
            </motion.div>
          </FadeIn>
        </div>

        <FadeIn delay={0.6}>
          <div className="mt-20 grid grid-cols-2 gap-6 border-t border-border pt-12 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="text-3xl font-semibold tracking-tight text-ink md:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-ink-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
