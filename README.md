# Aura Dental — Премиальный лендинг стоматологической клиники

Современный коммерческий сайт на Next.js с фокусом на запись на консультацию и презентацию услуг.

## Стек

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS 4**
- **Framer Motion** — scroll-анимации
- **Lucide React** — иконки

## Запуск

```bash
npm install
npm run dev
```

Откройте [http://localhost:3000](http://localhost:3000).

## Сборка

```bash
npm run build
npm start
```

## Структура

- `src/app/` — layout, страницы, глобальные стили
- `src/components/sections/` — секции лендинга (Hero, Услуги, Врачи и др.)
- `src/components/layout/` — Header, Footer
- `src/components/ui/` — переиспользуемые UI-компоненты
- `src/lib/data.ts` — контент и данные сайта

## Секции

1. Hero — главный экран с CTA
2. Услуги — 6 направлений с фото
3. Преимущества — 6 причин выбрать клинику
4. Врачи — команда специалистов
5. До/После — интерактивные кейсы
6. Этапы лечения — timeline процесса
7. Отзывы — истории пациентов
8. FAQ — аккордеон с вопросами
9. Контакты — форма записи и карта
