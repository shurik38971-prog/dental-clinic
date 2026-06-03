"use client";

import { FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { advantages } from "@/lib/data";
import {
  Award,
  Clock,
  Heart,
  Microscope,
  Shield,
  Users,
} from "lucide-react";

const iconMap = {
  shield: Shield,
  microscope: Microscope,
  clock: Clock,
  heart: Heart,
  award: Award,
  users: Users,
};

export function Advantages() {
  return (
    <section className="section-padding">
      <div className="container-wide">
        <SectionHeading
          label="Почему мы"
          title="Преимущества в понятной подаче"
          description="Нейтральные UX-акценты, которые помогают сформировать доверие без неподтверждённых обещаний."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {advantages.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <FadeIn key={item.title} delay={index * 0.07}>
                <div className="group rounded-2xl border border-border bg-white p-7 transition-all duration-500 hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent-light text-accent transition-colors group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
