"use client";

import { Section } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import {
  defaultTanningBedImage,
  tanningBedTypeLabels,
  tanningBeds,
  type TanningBed,
} from "@/lib/tanning-beds";
import useEmblaCarousel from "embla-carousel-react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

function TanningBedImage({ bed }: { bed: TanningBed }) {
  const src = bed.image ?? defaultTanningBedImage;

  return (
    <div className="relative aspect-[5/3] w-full overflow-hidden bg-stone">
      <Image
        src={src}
        alt={`${bed.brand} ${bed.name} — ${tanningBedTypeLabels[bed.type]}`}
        fill
        className="object-cover"
        sizes="(max-width: 640px) 72vw, (max-width: 768px) 44vw, 36vw"
      />

      <div className="absolute left-4 top-4">
        <span className="inline-block border border-ink/10 bg-cream/80 px-2.5 py-0.5 text-[9px] font-medium uppercase tracking-[0.18em] text-ink-muted backdrop-blur-sm">
          {tanningBedTypeLabels[bed.type]}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold/25 to-transparent" />
    </div>
  );
}

function TanningBedSlide({
  bed,
  active,
}: {
  bed: TanningBed;
  active: boolean;
}) {
  return (
    <article
      className={cn(
        "min-w-0 flex-[0_0_72%] pl-3 transition-opacity duration-500 sm:flex-[0_0_44%] md:flex-[0_0_36%] lg:flex-[0_0_30%]",
        active ? "opacity-100" : "opacity-50",
      )}
    >
      <div
        className={cn(
          "overflow-hidden border bg-cream transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
          active
            ? "border-gold/35 shadow-[0_12px_40px_-18px_rgba(122,92,50,0.25)]"
            : "border-gold/10",
        )}
      >
        <TanningBedImage bed={bed} />

        <div className="border-t border-stone px-4 py-4 sm:px-5 sm:py-5">
          <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-gold">
            {bed.brand}
          </p>
          <h3 className="mt-1.5 font-serif text-lg font-light leading-snug text-ink sm:text-xl">
            {bed.name}
          </h3>
          <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ink-muted">
            {bed.tagline}
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {bed.specs.map((spec) => (
              <li
                key={spec}
                className="border border-stone bg-stone/40 px-2 py-0.5 text-[9px] uppercase tracking-[0.12em] text-ink-muted"
              >
                {spec}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}

export function TanningCarousel({ showLink = true }: { showLink?: boolean }) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    loop: true,
    skipSnaps: false,
    dragFree: false,
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi],
  );

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };

    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || prefersReducedMotion) return;

    const interval = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 6000);

    return () => window.clearInterval(interval);
  }, [emblaApi, prefersReducedMotion]);

  const formattedIndex = String(selectedIndex + 1).padStart(2, "0");
  const formattedTotal = String(tanningBeds.length).padStart(2, "0");

  return (
    <Section
      variant="default"
      className="relative overflow-hidden border-y border-gold/15 bg-linen py-16 sm:py-20 lg:py-24"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "linear-gradient(145deg, color-mix(in srgb, var(--color-cream) 35%, transparent) 0%, transparent 50%, color-mix(in srgb, var(--color-gold-light) 7%, transparent) 100%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 100% 0%, color-mix(in srgb, var(--color-sun-warm) 6%, transparent), transparent 62%)",
        }}
      />

      <div className="relative">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-lg"
          >
            <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
              Onze cabines
            </p>
            <h2 className="mt-3 font-serif text-2xl font-light leading-tight text-ink sm:text-3xl lg:text-4xl">
              Acht premium zonnebanken
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Van high-pressure standcabines tot collageen-boosters — elke cabine
              voldoet aan de Europese 0,3-norm.
            </p>
            {showLink && (
              <Link
                href="/zonnen"
                className="group mt-5 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.15em] text-gold-deep transition-colors hover:text-gold"
              >
                Meer over verantwoord zonnen
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            )}
          </motion.div>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.08 }}
            className="flex shrink-0 items-center gap-4"
          >
            <p
              className="font-serif text-2xl font-light tabular-nums text-ink"
              aria-live="polite"
            >
              <span className="text-gold-deep">{formattedIndex}</span>
              <span className="mx-1.5 text-ink/20">/</span>
              <span className="text-ink/35">{formattedTotal}</span>
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={scrollPrev}
                className="flex h-10 w-10 items-center justify-center border border-gold/20 bg-cream text-ink-muted transition-all duration-300 hover:border-gold/50 hover:text-gold-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                aria-label="Vorige zonnebank"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                className="flex h-10 w-10 items-center justify-center border border-gold/20 bg-cream text-ink-muted transition-all duration-300 hover:border-gold/50 hover:text-gold-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                aria-label="Volgende zonnebank"
              >
                <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              </button>
            </div>
          </motion.div>
        </div>

        <div className="relative mt-8 sm:mt-10">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="-ml-3 flex">
              {tanningBeds.map((bed, index) => (
                <TanningBedSlide
                  key={bed.id}
                  bed={bed}
                  active={index === selectedIndex}
                />
              ))}
            </div>
          </div>

          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-linen to-transparent sm:block lg:w-24"
            aria-hidden
          />
        </div>

        <div className="mt-6 flex items-center gap-2">
          {tanningBeds.map((bed, index) => (
            <button
              key={bed.id}
              type="button"
              onClick={() => scrollTo(index)}
              className="group relative h-px flex-1 overflow-hidden bg-gold/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
              aria-label={`Ga naar ${bed.name}`}
              aria-current={index === selectedIndex ? "true" : undefined}
            >
              <span
                className={cn(
                  "absolute inset-y-0 left-0 bg-gold transition-all duration-500 ease-out",
                  index === selectedIndex ? "w-full" : "w-0 group-hover:w-1/3",
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </Section>
  );
}
