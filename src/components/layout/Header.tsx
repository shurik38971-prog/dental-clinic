"use client";

import { Button } from "@/components/ui/Button";
import { navLinks, siteConfig } from "@/lib/data";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        isScrolled
          ? "glass py-3 shadow-sm"
          : "bg-transparent py-5",
      )}
    >
      <div className="container-wide flex items-center justify-between px-5 md:px-8 lg:px-12">
        <Link href="/" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent text-sm font-bold text-white transition-transform group-hover:scale-105">
            A
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-tight text-ink">
              {siteConfig.name}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-ink-subtle">
              {siteConfig.tagline}
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-ink-muted transition-colors hover:text-ink"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={siteConfig.phoneHref}
            className="text-sm font-medium text-ink-muted transition-colors hover:text-ink"
          >
            {siteConfig.phone}
          </a>
          <Button href={siteConfig.bookingHref} size="sm" showArrow>
            Записаться на консультацию
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-white lg:hidden"
          aria-label={isMobileOpen ? "Закрыть меню" : "Открыть меню"}
        >
          {isMobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {isMobileOpen && (
        <div className="fixed inset-0 top-[72px] z-40 bg-cream lg:hidden">
          <nav className="flex flex-col gap-1 p-5">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="rounded-xl px-4 py-3 text-lg font-medium text-ink transition-colors hover:bg-white"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 space-y-3 border-t border-border pt-6">
              <a
                href={siteConfig.phoneHref}
                className="block px-4 text-sm text-ink-muted"
              >
                {siteConfig.phone}
              </a>
              <Button
                href={siteConfig.bookingHref}
                className="w-full"
                onClick={() => setIsMobileOpen(false)}
              >
                Записаться на консультацию
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
