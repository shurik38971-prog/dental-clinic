export const projectInfo = {
  title: "О проекте",
  description:
    "Концепт сайта стоматологической клиники, созданный для демонстрации подхода к проектированию интерфейсов, UX и современной веб-разработке.",
  note: "Все тексты, контакты и профили — демонстрационные. Проект показывает навыки разработки, а не реальную клинику.",
};

export const technologies = [
  {
    name: "Next.js",
    description: "App Router, статическая генерация, SEO-ready разметка",
  },
  {
    name: "TypeScript",
    description: "Строгая типизация данных и компонентов",
  },
  {
    name: "Tailwind CSS",
    description: "Design tokens, адаптивная сетка, utility-first стили",
  },
  {
    name: "Framer Motion",
    description: "Scroll-reveal, аккордеон FAQ, micro-interactions",
  },
];

export const devCapabilities = [
  {
    id: "responsive",
    icon: "smartphone" as const,
    title: "Адаптивность",
    description:
      "Mobile-first вёрстка: бургер-меню, fluid-сетки, touch-friendly CTA и читаемая типографика на всех breakpoints.",
    tags: ["320px+", "Fluid grid", "Touch targets"],
  },
  {
    id: "performance",
    icon: "zap" as const,
    title: "Производительность",
    description:
      "SSG-страница, оптимизация изображений через next/image, lazy-loading и минимальный JS на первом экране.",
    tags: ["SSG", "next/image", "Code splitting"],
  },
  {
    id: "ux",
    icon: "layout" as const,
    title: "UX-решения",
    description:
      "Понятная навигация, якорные секции, форма с feedback-состоянием и сценарии без перегруза контентом.",
    tags: ["Anchor nav", "Form states", "Clear hierarchy"],
  },
  {
    id: "ui",
    icon: "sparkles" as const,
    title: "UI-паттерны",
    description:
      "Glass header, bento-карточки, аккордеон, before/after slider, timeline и premium-минимализм в духе Apple / Linear.",
    tags: ["Glassmorphism", "Bento", "Timeline"],
  },
];

export const projectMetrics = [
  { label: "Архитектура", value: "App Router" },
  { label: "Рендеринг", value: "Static (SSG)" },
  { label: "Компоненты", value: "Modular" },
  { label: "Анимации", value: "On scroll" },
];
