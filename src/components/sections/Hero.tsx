"use client";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function SunRings({ className }: { className?: string }) {
  const rings = [
    { r: 108, stroke: "var(--color-gold-light)", opacity: 0.45, duration: 160 },
    { r: 132, stroke: "var(--color-gold)", opacity: 0.38, duration: 200 },
    { r: 156, stroke: "var(--color-sun-warm)", opacity: 0.32, duration: 240 },
    { r: 180, stroke: "var(--color-blizz-red)", opacity: 0.22, duration: 280 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.6, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "pointer-events-none absolute h-[min(70vw,500px)] w-[min(70vw,500px)]",
        className,
      )}
      aria-hidden
    >
      <div
        className="absolute inset-[16%] rounded-full"
        style={{
          background:
            "radial-gradient(circle, color-mix(in srgb, var(--color-gold) 10%, transparent) 0%, transparent 74%)",
        }}
      />
      {rings.map((ring, i) => (
        <motion.svg
          key={ring.r}
          viewBox="0 0 260 260"
          className="absolute inset-0 h-full w-full"
          animate={{ rotate: i % 2 === 0 ? 360 : -360 }}
          transition={{
            duration: ring.duration,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <circle
            cx="130"
            cy="130"
            r={ring.r}
            fill="none"
            stroke={ring.stroke}
            strokeWidth="1.15"
            strokeOpacity={ring.opacity}
            strokeDasharray="3 16 2 22 5 12"
            strokeLinecap="round"
          />
        </motion.svg>
      ))}
    </motion.div>
  );
}

const stats = [
  {
    value: siteConfig.reviews.rating,
    label: `Google · ${siteConfig.reviews.count}+ reviews`,
  },
  { value: "SVZ", label: "Verantwoord zonnen" },
  { value: "Centrum", label: "Spittaalstraat 18" },
] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden
        style={{
          background:
            "radial-gradient(ellipse 48% 38% at 92% 12%, color-mix(in srgb, var(--color-gold) 7%, transparent), transparent 72%)",
        }}
      />

      <SunRings className="left-[63%] top-[36%] z-[1] hidden -translate-x-1/2 -translate-y-1/2 opacity-[0.72] lg:block xl:left-[61%] xl:top-[38%]" />

      <div className="lg:grid lg:min-h-[100svh] lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)]">
        <div className="relative z-10 flex flex-col justify-center px-5 pb-14 pt-28 sm:px-8 sm:pb-16 sm:pt-32 lg:px-0 lg:py-24">
          <div className="mx-auto w-full max-w-7xl lg:mx-0 lg:max-w-none lg:pl-12 lg:pr-10 xl:pl-[max(3rem,calc((100vw-80rem)/2+3rem))] xl:pr-16">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] font-medium uppercase tracking-[0.32em] text-blizz-red"
            >
              Zutphen · sinds {siteConfig.trust.yearsInBusiness.replace("+", "")} jaar
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 max-w-[12ch] font-serif text-[2.85rem] font-light leading-[1.02] tracking-[-0.02em] text-ink sm:max-w-none sm:text-6xl lg:text-[4.5rem] xl:text-[5rem]"
            >
              Zon als
              <br />
              <span className="italic text-blizz-red">bron van leven</span>
            </motion.h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 h-px w-16 origin-left bg-gradient-to-r from-blizz-red/80 to-transparent"
              aria-hidden
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-8 max-w-md text-[15px] leading-[1.8] text-ink-muted sm:text-base lg:text-[17px]"
            >
              Verantwoord zonnen in het hart van Zutphen. Persoonlijk advies,
              strikte hygiëne en een rustige studio waar je even tot jezelf
              komt.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-11 flex flex-col gap-5 sm:flex-row sm:items-center"
            >
              <Button href={siteConfig.contact.phoneHref} variant="primary" size="lg">
                Plan je bezoek
              </Button>
              <Link
                href="/over"
                className="group inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-gold-deep"
              >
                Ontdek Blizz
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
                  aria-hidden
                />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.58 }}
              className="mt-16 hidden items-stretch divide-x divide-stone sm:flex"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="pr-10 last:pr-0 [&:not(:first-child)]:pl-10">
                  <p className="font-serif text-[1.75rem] font-light leading-none text-ink">
                    {stat.value}
                  </p>
                  <p className="mt-3 text-[10px] uppercase tracking-[0.24em] text-ink-muted/75">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="absolute inset-0">
            <Image
              src="/images/hero.jpg"
              alt="Blizz Zonnestudio aan de Spittaalstraat in Zutphen"
              fill
              priority
              quality={92}
              className="object-cover object-[68%_center]"
              sizes="50vw"
            />
          </div>

          <div
            className="absolute inset-0 bg-gradient-to-r from-cream from-12% via-cream/55 via-32% to-transparent to-58%"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-cream/20 via-transparent to-cream/10"
            aria-hidden
          />

        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="relative -mx-5 mt-2 aspect-[5/4] overflow-hidden sm:-mx-8 sm:aspect-[16/10] lg:hidden"
      >
        <Image
          src="/images/hero.jpg"
          alt=""
          fill
          priority
          quality={90}
          className="object-cover object-[62%_center]"
          sizes="100vw"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-cream via-cream/10 to-transparent"
          aria-hidden
        />
        <SunRings className="right-[-2%] top-[30%] z-[1] -translate-y-1/2 opacity-75 sm:right-[6%] sm:top-[34%]" />
      </motion.div>

      <div className="mx-5 mt-10 grid grid-cols-3 gap-4 border-t border-stone pt-8 sm:mx-8 sm:hidden">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="font-serif text-xl font-light text-ink">{stat.value}</p>
            <p className="mt-2 text-[9px] uppercase leading-snug tracking-[0.18em] text-ink-muted/75">
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div
        className="pointer-events-none mx-auto mt-16 h-px w-full max-w-7xl bg-gradient-to-r from-transparent via-stone to-transparent px-5 sm:px-8 lg:px-12"
        aria-hidden
      />
    </section>
  );
}
