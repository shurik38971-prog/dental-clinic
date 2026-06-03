"use client";

import { FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews } from "@/lib/data";
import { Quote } from "lucide-react";

export function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-white">
      <div className="container-wide">
        <SectionHeading
          label="UX-сценарии"
          title="Как сайт решает задачи пациента"
          description="Примеры пользовательских сценариев для демонстрации логики лендинга. Это не отзывы реальных людей."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review, index) => (
            <FadeIn key={review.id} delay={index * 0.1}>
              <article className="relative flex h-full flex-col rounded-2xl border border-border bg-cream p-7 transition-all duration-500 hover:shadow-lg hover:shadow-ink/5">
                <Quote className="mb-4 h-8 w-8 text-accent/30" />

                <h3 className="mb-3 text-base font-semibold text-ink">
                  {review.title}
                </h3>

                <p className="flex-1 text-sm leading-relaxed text-ink-muted md:text-base">
                  {review.text}
                </p>

                <div className="mt-6 border-t border-border pt-5">
                  <span className="inline-block rounded-full bg-accent-light px-3 py-1 text-xs font-medium text-accent">
                    {review.tag}
                  </span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
