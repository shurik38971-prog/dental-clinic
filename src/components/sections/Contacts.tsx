"use client";

import { FadeIn } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/data";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

export function Contacts() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <section id="contacts" className="section-padding bg-white">
      <div className="container-wide">
        <SectionHeading
          label="Контакты"
          title="Пример блока обратной связи"
          description="Форма и контакты работают в демо-режиме: показывают UX записи без отправки данных."
        />

        <div className="grid gap-8 lg:grid-cols-5 lg:gap-12">
          <FadeIn className="lg:col-span-2">
            <div className="space-y-6">
              <div className="flex items-start gap-4 rounded-2xl border border-border p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                    Телефон (демо)
                  </p>
                  <p className="mt-1 text-lg font-semibold text-ink">
                    {siteConfig.phone}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-border p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                    Email (демо)
                  </p>
                  <p className="mt-1 text-lg font-semibold text-ink">
                    {siteConfig.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-border p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                    Адрес (демо)
                  </p>
                  <p className="mt-1 text-lg font-semibold text-ink">
                    {siteConfig.address}
                  </p>
                  <p className="mt-0.5 text-sm text-ink-muted">
                    {siteConfig.addressDetail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-2xl border border-border p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-light text-accent">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-subtle">
                    Режим работы (демо)
                  </p>
                  <p className="mt-1 text-sm text-ink-muted">
                    {siteConfig.hours}
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="lg:col-span-3">
            {isSubmitted ? (
              <div className="flex h-full min-h-[400px] flex-col items-center justify-center rounded-3xl border border-accent/20 bg-accent-light/30 p-8 text-center">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-accent text-2xl text-white">
                  ✓
                </div>
                <h3 className="text-xl font-semibold text-ink">
                  Демо-форма сработала
                </h3>
                <p className="mt-2 max-w-sm text-sm text-ink-muted">
                  Это имитация отправки заявки. В реальном проекте здесь
                  подключается CRM, почта или Telegram-бот.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="rounded-3xl border border-border bg-cream p-6 md:p-8"
              >
                <h3 className="mb-2 text-lg font-semibold text-ink">
                  Демо-форма записи
                </h3>
                <p className="mb-6 text-sm text-ink-muted">
                  Заполните поля, чтобы увидеть сценарий подтверждения заявки.
                </p>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-xs font-medium text-ink-muted"
                    >
                      Ваше имя
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Анна"
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-subtle focus:border-accent focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-xs font-medium text-ink-muted"
                    >
                      Телефон
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      placeholder="+7 (___) ___-__-__"
                      className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-subtle focus:border-accent focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="service"
                    className="mb-1.5 block text-xs font-medium text-ink-muted"
                  >
                    Интересующая услуга
                  </label>
                  <select
                    id="service"
                    name="service"
                    className="w-full rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-accent focus:ring-2 focus:ring-accent/20"
                  >
                    <option value="">Выберите услугу</option>
                    <option value="consultation">Консультация</option>
                    <option value="implants">Имплантация</option>
                    <option value="whitening">Отбеливание</option>
                    <option value="veneers">Виниры</option>
                    <option value="orthodontics">Ортодонтия</option>
                    <option value="treatment">Лечение</option>
                    <option value="hygiene">Гигиена</option>
                  </select>
                </div>

                <div className="mt-4">
                  <label
                    htmlFor="comment"
                    className="mb-1.5 block text-xs font-medium text-ink-muted"
                  >
                    Комментарий (необязательно)
                  </label>
                  <textarea
                    id="comment"
                    name="comment"
                    rows={3}
                    placeholder="Опишите ваш запрос..."
                    className="w-full resize-none rounded-xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none transition-colors placeholder:text-ink-subtle focus:border-accent focus:ring-2 focus:ring-accent/20"
                  />
                </div>

                <div className="mt-6">
                  <Button type="submit" size="lg" className="w-full sm:w-auto">
                    Отправить демо-заявку
                  </Button>
                  <p className="mt-3 text-xs text-ink-subtle">
                    Данные не сохраняются — это демонстрация интерфейса
                  </p>
                </div>
              </form>
            )}
          </FadeIn>
        </div>

        <FadeIn delay={0.3} className="mt-12">
          <div className="flex h-64 items-center justify-center rounded-3xl border border-dashed border-border bg-cream md:h-80">
            <p className="max-w-md px-6 text-center text-sm text-ink-muted">
              Здесь может быть карта проезда. В демо-версии блок оставлен как
              placeholder для визуального баланса секции.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
