"use client";

import { FadeUp } from "@/components/ui/FadeUp";
import { Section, SectionHeader } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export function Gallery() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = () => setSelectedIndex(null);

  const lightboxPrev = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null) return null;
      const total = siteConfig.gallery.length;
      return (current - 1 + total) % total;
    });
  }, []);

  const lightboxNext = useCallback(() => {
    setSelectedIndex((current) => {
      if (current === null) return null;
      return (current + 1) % siteConfig.gallery.length;
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
        return;
      }

      if (event.key === "ArrowLeft") lightboxPrev();
      if (event.key === "ArrowRight") lightboxNext();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, lightboxPrev, lightboxNext]);

  return (
    <Section>
      <FadeUp>
        <SectionHeader
          eyebrow="De studio"
          title="Blizz in beeld"
          subtitle="Warm, schoon en uitnodigend — midden in het centrum van Zutphen."
        />
      </FadeUp>

      <div className="grid gap-4 sm:grid-cols-12 sm:gap-5">
        {siteConfig.gallery.map((image, index) => (
          <FadeUp
            key={image.src}
            delay={0.08 + index * 0.06}
            className={cn(
              index === 0 && "sm:col-span-7 sm:row-span-2",
              index === 1 && "sm:col-span-5",
              index === 2 && "sm:col-span-5",
            )}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(index)}
              className={cn(
                "group relative block w-full overflow-hidden bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2",
                index === 0 ? "aspect-[4/5] sm:aspect-auto sm:h-full sm:min-h-[28rem]" : "aspect-[4/3]",
              )}
              aria-label={`${image.alt} vergroten`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                sizes={
                  index === 0
                    ? "(max-width: 640px) 100vw, 58vw"
                    : "(max-width: 640px) 100vw, 42vw"
                }
              />
              <div className="absolute inset-0 bg-ink/0 transition-colors duration-500 group-hover:bg-ink/15" />
            </button>
          </FadeUp>
        ))}
      </div>

      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-4 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label="Fotogalerij vergroting"
            onClick={closeLightbox}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-5 top-5 text-xs font-semibold uppercase tracking-[0.2em] text-cream/70 transition-colors hover:text-cream"
              aria-label="Sluiten"
            >
              <X className="h-6 w-6" aria-hidden />
            </button>

            <div
              className="w-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
                transition={{ duration: 0.3 }}
                className="relative aspect-[4/3] w-full"
              >
                <Image
                  src={siteConfig.gallery[selectedIndex].src}
                  alt={siteConfig.gallery[selectedIndex].alt}
                  fill
                  className="object-contain"
                  sizes="(max-width: 1024px) 100vw, 1024px"
                  priority
                />
              </motion.div>
              <p className="mt-6 text-center text-xs uppercase tracking-[0.15em] text-cream/50">
                {siteConfig.gallery[selectedIndex].alt}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}
