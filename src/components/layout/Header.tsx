"use client";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import { Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const isTransparent = isHome && !isScrolled && !isMenuOpen;
  const isSolid = !isTransparent;
  const useDarkNav = isSolid || isHome;

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen]);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        isSolid
          ? "border-b border-blizz-red/10 bg-cream/95 shadow-[0_1px_24px_-8px_rgba(18,16,14,0.08)] backdrop-blur-md"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-[5rem] max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-12">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-3.5 lg:justify-self-start sm:gap-4"
          onClick={closeMenu}
        >
          <Image
            src="/logo.png"
            alt={siteConfig.name}
            width={48}
            height={48}
            className="h-11 w-11 object-contain transition-transform duration-500 group-hover:scale-[1.03] sm:h-12 sm:w-12"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl font-medium uppercase tracking-[0.06em] text-blizz-red transition-colors group-hover:text-blizz-red-light sm:text-[1.35rem]">
              BLIZZ
            </span>
            <span
              className={cn(
                "mt-1 text-[9px] uppercase tracking-[0.24em] sm:text-[10px]",
                useDarkNav ? "text-ink-muted" : "text-cream/60",
              )}
            >
              Zonnestudio
            </span>
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 md:flex lg:justify-self-center lg:gap-9"
          aria-label="Hoofdnavigatie"
        >
          {siteConfig.nav.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-[11px] font-medium uppercase tracking-[0.22em] transition-colors",
                  useDarkNav
                    ? isActive
                      ? "text-blizz-red"
                      : "text-ink-muted hover:text-blizz-red"
                    : isActive
                      ? "text-blizz-red-light"
                      : "text-cream/70 hover:text-cream",
                )}
              >
                {item.label}
                {isActive && (
                  <span
                    className={cn(
                      "absolute -bottom-1 left-0 h-px w-full",
                      useDarkNav ? "bg-blizz-red" : "bg-blizz-red-light",
                    )}
                    aria-hidden
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end gap-3 lg:justify-self-end">
          <div className="hidden md:flex">
            <Button
              href={siteConfig.contact.phoneHref}
              variant="primary"
              size="sm"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden />
              Bel ons
            </Button>
          </div>

          <button
            type="button"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center transition-colors lg:hidden",
              useDarkNav
                ? "text-ink hover:text-gold-deep"
                : "text-cream hover:text-gold-light",
            )}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-nav"
            aria-label={isMenuOpen ? "Menu sluiten" : "Menu openen"}
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" aria-hidden />
            ) : (
              <Menu className="h-5 w-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={cn(
          "border-t border-stone/60 bg-cream md:hidden",
          isMenuOpen ? "block" : "hidden",
        )}
      >
        <nav
          className="mx-auto flex max-w-7xl flex-col gap-1 px-5 py-6 sm:px-8"
          aria-label="Mobiele navigatie"
        >
          {siteConfig.nav.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "border-b border-stone/50 py-4 text-sm font-medium uppercase tracking-[0.15em] transition-colors last:border-0",
                  isActive ? "text-blizz-red" : "text-ink-muted hover:text-blizz-red",
                )}
                onClick={closeMenu}
              >
                {item.label}
              </Link>
            );
          })}
          <Button
            href={siteConfig.contact.phoneHref}
            variant="primary"
            size="md"
            className="mt-4 w-full"
            onClick={closeMenu}
          >
            <Phone className="h-4 w-4" aria-hidden />
            {siteConfig.contact.phone}
          </Button>
        </nav>
      </div>
    </header>
  );
}
