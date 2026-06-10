import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/ui/FadeUp";
import { Section } from "@/components/ui/Section";
import { SocialFollow } from "@/components/ui/SocialFollow";
import { siteConfig } from "@/lib/site-config";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const pages = [
  {
    href: "/over",
    eyebrow: "Ons verhaal",
    title: "Meer dan twintig jaar in Zutphen",
    description:
      "Persoonlijke aandacht, een warme ontvangst en een studio waar hygiëne geen detail is maar standaard.",
    image: "/images/gallery-3.jpg",
  },
  {
    href: "/zonnen",
    eyebrow: "Verantwoord zonnen",
    title: "Advies op maat, conform SVZ-normen",
    description:
      "Professioneel huidadvies, Europese 0,3-norm en cabines die na elke sessie grondig worden gereinigd.",
    image: "/images/gallery-2.jpg",
  },
  {
    href: "/studio",
    eyebrow: "De studio",
    title: "Warm, schoon en uitnodigend",
    description:
      "Bekijk onze cabines en ontdek de sfeer van Blizz — midden in het centrum van Zutphen.",
    image: "/images/gallery-1.jpg",
  },
] as const;

export function HomeIntro() {
  return (
    <Section variant="stone" className="relative border-b border-cream/70">
      <div className="grid items-end gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
        <FadeUp>
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
            Blizz Zonnestudio
          </p>
          <h2 className="mt-4 font-serif text-3xl font-light leading-tight text-ink sm:text-4xl lg:text-5xl">
            Een plek om te pauzeren, op te laden en te genieten
          </h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <p className="text-base leading-relaxed text-ink-muted sm:text-lg">
            Door haar licht, warmte en energie is de zon de grondslag van het
            leven. Bij Blizz geloven we dat een moment onder de zonnebank meer
            is dan kleur op je huid — het is een bewuste pauze voor lichaam en
            geest.
          </p>
          <Link
            href="/over"
            className="group mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-deep transition-colors hover:text-gold"
          >
            Lees ons verhaal
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </FadeUp>
      </div>
    </Section>
  );
}

export function HomeExplore() {
  return (
    <Section variant="default">
      <FadeUp>
        <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
          Ontdek Blizz
        </p>
        <h2 className="mt-4 max-w-xl font-serif text-3xl font-light leading-tight text-ink sm:text-4xl">
          Verken onze wereld van verantwoord zonnen
        </h2>
      </FadeUp>

      <div className="mt-14 divide-y divide-stone sm:mt-16">
        {pages.map((page, index) => (
          <FadeUp key={page.href} delay={index * 0.08}>
            <Link
              href={page.href}
              className="group grid items-center gap-8 py-12 first:pt-0 sm:grid-cols-[1fr_1.4fr] sm:gap-12 lg:grid-cols-[1fr_2fr] lg:py-16"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-ink">
                <Image
                  src={page.image}
                  alt=""
                  fill
                  loading="lazy"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, 40vw"
                />
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
                  {page.eyebrow}
                </p>
                <h3 className="mt-3 font-serif text-2xl font-light text-ink transition-colors group-hover:text-gold-deep sm:text-3xl">
                  {page.title}
                </h3>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
                  {page.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-deep transition-colors group-hover:text-gold">
                  Bekijk
                  <ArrowRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    aria-hidden
                  />
                </span>
              </div>
            </Link>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}

export function HomeContactCTA() {
  return (
    <Section variant="ink">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <FadeUp>
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold-light">
            Bezoek ons
          </p>
          <h2 className="mt-4 font-serif text-3xl font-light leading-tight text-cream sm:text-4xl">
            Kom langs in het centrum van Zutphen
          </h2>
          <p className="mt-5 text-base leading-relaxed text-cream/65">
            {siteConfig.contact.address.full}. Ruime openingstijden, ook in het
            weekend. Bel of app ons voor persoonlijk advies.
          </p>
          <SocialFollow variant="light" className="mt-6" />
        </FadeUp>

        <FadeUp delay={0.1} className="flex flex-col gap-4 sm:flex-row lg:justify-end">
          <Button
            href={siteConfig.contact.phoneHref}
            variant="primary"
            size="lg"
          >
            {siteConfig.contact.phone}
          </Button>
          <Button
            href="/contact"
            variant="light"
            size="lg"
          >
            Contact & route
          </Button>
        </FadeUp>
      </div>
    </Section>
  );
}
