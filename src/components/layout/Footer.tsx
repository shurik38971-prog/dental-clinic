import { siteConfig, navLinks } from "@/lib/data";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-ink text-white">
      <div className="container-wide section-padding !pb-10 !pt-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="mb-4 flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-sm font-bold">
                A
              </div>
              <span className="text-sm font-semibold">{siteConfig.name}</span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-400">
              Премиальная стоматология с индивидуальным подходом. Здоровая
              улыбка начинается с доверия.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Навигация
            </h4>
            <ul className="space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Контакты
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li>{siteConfig.address}</li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-xs font-semibold uppercase tracking-widest text-zinc-500">
              Режим работы
            </h4>
            <p className="text-sm text-zinc-400">{siteConfig.hours}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-zinc-800 pt-8 md:flex-row">
          <p className="text-xs text-zinc-500">
            © {currentYear} {siteConfig.name}. Все права защищены.
          </p>
          <div className="flex gap-6 text-xs text-zinc-500">
            <Link href="#" className="transition-colors hover:text-zinc-300">
              Политика конфиденциальности
            </Link>
            <Link href="#" className="transition-colors hover:text-zinc-300">
              Лицензия № ЛО-77-01-012345
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
