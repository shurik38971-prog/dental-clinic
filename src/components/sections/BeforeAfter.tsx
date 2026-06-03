"use client";

import { FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { beforeAfterCases } from "@/lib/data";
import Image from "next/image";
import { useState } from "react";

export function BeforeAfter() {
  const [activeCase, setActiveCase] = useState(0);
  const current = beforeAfterCases[activeCase];

  return (
    <section id="before-after" className="section-padding">
      <div className="container-wide">
        <SectionHeading
          label="Результаты"
          title="Пример блока «До / После»"
          description="Визуальный формат для демонстрации результатов лечения. Изображения — стоковые референсы, не подтверждённые клинические случаи."
        />

        <FadeIn>
          <div className="overflow-hidden rounded-3xl border border-border bg-white shadow-xl shadow-ink/5">
            <div className="grid lg:grid-cols-2">
              <div className="relative aspect-square lg:aspect-auto lg:min-h-[480px]">
                <div className="grid h-full grid-cols-2">
                  <div className="relative">
                    <Image
                      src={current.before}
                      alt={`Демо «до»: ${current.title}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      До
                    </span>
                  </div>
                  <div className="relative">
                    <Image
                      src={current.after}
                      alt={`Демо «после»: ${current.title}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 50vw, 25vw"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">
                      После
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="text-xs font-semibold uppercase tracking-widest text-accent">
                  {current.duration}
                </p>
                <h3 className="mt-3 text-2xl font-semibold text-ink md:text-3xl">
                  {current.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {current.description}
                </p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {beforeAfterCases.map((item, index) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveCase(index)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                        activeCase === index
                          ? "bg-accent text-white"
                          : "bg-cream text-ink-muted hover:bg-accent-light hover:text-accent"
                      }`}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
