"use client";

import { FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { treatmentSteps } from "@/lib/data";

export function TreatmentSteps() {
  return (
    <section className="section-padding bg-ink text-white">
      <div className="container-wide">
        <SectionHeading
          label="Процесс"
          title="Как проходит лечение"
          description="Пример пользовательского пути от первого визита до завершения лечения — без привязки к конкретной клинике."
          className="[&_h2]:text-white [&_p]:text-zinc-400"
        />

        <div className="relative">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-zinc-800 md:left-1/2 md:block" />

          <div className="space-y-8 md:space-y-0">
            {treatmentSteps.map((step, index) => (
              <FadeIn key={step.step} delay={index * 0.12}>
                <div
                  className={`relative flex flex-col md:flex-row md:items-center ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="hidden md:block md:w-1/2" />

                  <div className="absolute left-0 z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-accent bg-ink text-sm font-bold text-accent md:left-1/2 md:-translate-x-1/2">
                    {step.step}
                  </div>

                  <div
                    className={`md:w-1/2 ${
                      index % 2 === 0
                        ? "md:pr-16 md:text-right"
                        : "md:pl-16"
                    }`}
                  >
                    <div className="ml-16 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 md:ml-0">
                      <div className="mb-2 flex items-center gap-3 md:justify-end">
                        <span className="text-xs font-medium text-accent md:order-2">
                          {step.duration}
                        </span>
                        <h3 className="text-lg font-semibold md:order-1">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm leading-relaxed text-zinc-400">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
