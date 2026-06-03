"use client";

import { FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { doctors, siteConfig } from "@/lib/data";
import Image from "next/image";

export function Doctors() {
  return (
    <section id="doctors" className="section-padding bg-white">
      <div className="container-wide">
        <SectionHeading
          label="Команда"
          title="Пример блока специалистов"
          description="Вымышленные профили для демонстрации структуры карточек врачей. Не являются реальными специалистами."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor, index) => (
            <FadeIn key={doctor.id} delay={index * 0.1}>
              <article className="group overflow-hidden rounded-2xl border border-border bg-cream transition-all duration-500 hover:shadow-xl hover:shadow-ink/5">
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={doctor.image}
                    alt={`Демо-профиль: ${doctor.name}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-xs font-medium text-white/70">
                      Демо-профиль
                    </p>
                  </div>
                </div>

                <div className="p-5">
                  <h3 className="text-lg font-semibold text-ink">
                    {doctor.name}
                  </h3>
                  <p className="mt-1 text-sm text-accent">{doctor.role}</p>
                  <div className="mt-3 border-t border-border pt-3">
                    <p className="text-xs leading-relaxed text-ink-muted">
                      {doctor.focus}
                    </p>
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <Button href={siteConfig.bookingHref} showArrow>
            Пример формы записи
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
