import { FadeUp } from "@/components/ui/FadeUp";
import { Section, SectionHeader } from "@/components/ui/Section";
import { cn } from "@/lib/cn";
import { faqItems, getFaqJsonLd } from "@/lib/faq";
import { siteConfig } from "@/lib/site-config";
import { ChevronDown } from "lucide-react";
import Link from "next/link";

export function FaqSection() {
  const faqJsonLd = getFaqJsonLd();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <Section variant="stone" className="border-y border-cream/70">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16 lg:items-start">
          <FadeUp className="lg:sticky lg:top-28">
            <SectionHeader
              eyebrow="Veelgestelde vragen"
              title="Goed om te weten voor je bezoek"
              subtitle="Praktische vragen over onze cabines, hygiëne en verantwoord zonnen — helder beantwoord."
              className="mb-0"
            />
            <p className="mt-8 text-sm leading-relaxed text-ink-muted">
              Staat je vraag er niet bij? Bel ons op{" "}
              <a
                href={siteConfig.contact.phoneHref}
                className="border-b border-gold/30 text-ink transition-colors hover:border-gold hover:text-gold-deep"
              >
                {siteConfig.contact.phone}
              </a>{" "}
              of{" "}
              <Link
                href="/contact"
                className="border-b border-gold/30 text-ink transition-colors hover:border-gold hover:text-gold-deep"
              >
                neem contact op
              </Link>
              .
            </p>
          </FadeUp>

          <div className="space-y-3">
            {faqItems.map((item, index) => (
              <FadeUp key={item.question} delay={0.04 + index * 0.05}>
                <details className="group border border-stone bg-cream transition-[border-color,box-shadow] duration-300 open:border-gold/25 open:shadow-[0_8px_30px_-18px_rgba(122,92,50,0.2)]">
                  <summary className="flex cursor-pointer list-none items-start gap-4 px-5 py-5 text-left marker:content-none sm:gap-5 sm:px-6 sm:py-6 [&::-webkit-details-marker]:hidden">
                    <span
                      className="mt-0.5 shrink-0 font-serif text-sm tabular-nums text-gold/50 transition-colors duration-300 group-open:text-gold-deep"
                      aria-hidden
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <span className="min-w-0 flex-1 font-serif text-lg font-light leading-snug text-ink sm:text-xl">
                      {item.question}
                    </span>

                    <span
                      className={cn(
                        "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center border transition-all duration-300",
                        "border-stone bg-stone/50 text-gold-deep",
                        "group-open:border-gold/30 group-open:bg-gold/10 group-open:text-gold-deep",
                      )}
                      aria-hidden
                    >
                      <ChevronDown className="h-4 w-4 transition-transform duration-300 group-open:rotate-180" />
                    </span>
                  </summary>

                  <div className="border-t border-stone px-5 pb-5 pt-4 sm:px-6 sm:pb-6 sm:pt-5">
                    <p className="pl-9 text-sm leading-relaxed text-ink-muted sm:pl-10 sm:text-base">
                      {item.answer}
                    </p>
                  </div>
                </details>
              </FadeUp>
            ))}
          </div>
        </div>
      </Section>
    </>
  );
}
