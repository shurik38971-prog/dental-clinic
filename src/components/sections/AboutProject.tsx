"use client";

import { FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  devCapabilities,
  projectInfo,
  projectMetrics,
  technologies,
} from "@/lib/project";
import {
  Code2,
  Layout,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";

const iconMap = {
  smartphone: Smartphone,
  zap: Zap,
  layout: Layout,
  sparkles: Sparkles,
};

export function AboutProject() {
  return (
    <section id="about" className="section-padding bg-ink text-white">
      <div className="container-wide">
        <SectionHeading
          label="Портфолио"
          title={projectInfo.title}
          description={projectInfo.description}
          className="[&_h2]:text-white [&_p]:text-zinc-400"
        />

        <FadeIn>
          <div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {projectMetrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-2xl border border-zinc-800 bg-zinc-900/50 px-5 py-4"
              >
                <p className="text-xs uppercase tracking-widest text-zinc-500">
                  {metric.label}
                </p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        <FadeIn delay={0.05}>
          <div className="mb-12 rounded-3xl border border-zinc-800 bg-zinc-900/40 p-6 md:p-8">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20 text-accent">
                <Code2 className="h-5 w-5" />
              </div>
              <h3 className="text-lg font-semibold">Технологии</h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {technologies.map((tech) => (
                <div
                  key={tech.name}
                  className="rounded-2xl border border-zinc-800 bg-zinc-950/50 p-5 transition-colors hover:border-accent/30"
                >
                  <p className="font-semibold text-white">{tech.name}</p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {tech.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>

        <div className="grid gap-5 md:grid-cols-2">
          {devCapabilities.map((item, index) => {
            const Icon = iconMap[item.icon];

            return (
              <FadeIn key={item.id} delay={index * 0.08}>
                <article className="flex h-full flex-col rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 md:p-7">
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-zinc-700 bg-zinc-950/60 px-3 py-1 text-xs text-zinc-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn delay={0.2} className="mt-12">
          <p className="mx-auto max-w-3xl text-center text-sm leading-relaxed text-zinc-500">
            {projectInfo.note}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
