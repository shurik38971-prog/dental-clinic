"use client";

import { FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews } from "@/lib/data";
import { Quote, Star } from "lucide-react";

export function Reviews() {
  return (
    <section id="reviews" className="section-padding bg-white">
      <div className="container-wide">
        <SectionHeading
          label="Отзывы"
          title="Истории наших пациентов"
          description="Более 15 000 человек доверили нам свою улыбку. Вот что они говорят."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review, index) => (
            <FadeIn key={review.id} delay={index * 0.1}>
              <article className="relative flex h-full flex-col rounded-2xl border border-border bg-cream p-7 transition-all duration-500 hover:shadow-lg hover:shadow-ink/5">
                <Quote className="mb-4 h-8 w-8 text-accent/30" />

                <p className="flex-1 text-sm leading-relaxed text-ink-muted md:text-base">
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="mt-6 flex items-center justify-between border-t border-border pt-5">
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {review.name}
                    </p>
                    <p className="text-xs text-ink-muted">
                      {review.age} лет · {review.service}
                    </p>
                  </div>
                  <div className="flex gap-0.5">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
