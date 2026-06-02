"use client";

import { FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { services, siteConfig } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export function Services() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="container-wide">
        <SectionHeading
          label="Услуги"
          title="Комплексная забота о вашей улыбке"
          description="От профилактики до полной реконструкции — каждая процедура выполняется с использованием премиальных материалов и современного оборудования."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <FadeIn key={service.id} delay={index * 0.08}>
              <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-cream transition-all duration-500 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/5">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-start justify-between">
                    <h3 className="text-xl font-semibold text-ink">
                      {service.title}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 text-ink-subtle transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
                  </div>
                  <p className="mb-4 flex-1 text-sm leading-relaxed text-ink-muted">
                    {service.description}
                  </p>
                  <p className="text-sm font-semibold text-accent">
                    {service.price}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <Button href={siteConfig.bookingHref} variant="secondary" showArrow>
            Записаться на консультацию
          </Button>
        </FadeIn>
      </div>
    </section>
  );
}
