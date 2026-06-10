import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/ui/FadeUp";
import { Section, SectionHeader } from "@/components/ui/Section";
import { siteConfig } from "@/lib/site-config";
import { ArrowRight } from "lucide-react";

type ReviewsProps = {
  compact?: boolean;
};

export function Reviews({ compact = false }: ReviewsProps) {
  const { rating, count, source, quotes } = siteConfig.reviews;
  const displayQuotes = compact ? quotes.slice(0, 1) : quotes;

  return (
    <Section variant={compact ? "default" : "stone"}>
      <FadeUp>
        <SectionHeader
          eyebrow="Ervaringen"
          title="Wat klanten zeggen"
          subtitle={
            compact
              ? undefined
              : `Beoordeeld met ${rating} uit 5 op ${source} — op basis van meer dan honderd recensies.`
          }
        />
      </FadeUp>

      {!compact && (
        <FadeUp delay={0.1}>
          <div className="mb-12 inline-flex items-baseline gap-4 border-b border-gold/30 pb-4">
            <span className="font-serif text-5xl font-light text-gold-deep">
              {rating}
            </span>
            <div>
              <p className="text-sm font-medium text-ink">van 5 sterren</p>
              <p className="text-xs uppercase tracking-[0.15em] text-ink-muted">
                {count}+ reviews op {source}
              </p>
            </div>
          </div>
        </FadeUp>
      )}

      <div
        className={
          compact
            ? "grid gap-8 lg:grid-cols-[1fr_auto]"
            : "grid gap-8 md:grid-cols-3"
        }
      >
        {displayQuotes.map((quote, index) => (
          <FadeUp key={quote.author} delay={0.1 + index * 0.05}>
            <blockquote
              className={
                compact
                  ? "max-w-xl"
                  : "flex h-full flex-col border-t border-gold/20 pt-8"
              }
            >
              <p className="font-serif text-xl font-light leading-relaxed text-ink sm:text-2xl">
                &ldquo;{quote.text}&rdquo;
              </p>
              <footer className="mt-6 text-xs font-medium uppercase tracking-[0.15em] text-ink-muted">
                {quote.author}
              </footer>
            </blockquote>
          </FadeUp>
        ))}

        {compact && (
          <FadeUp delay={0.15} className="flex flex-col justify-end gap-4">
            <div>
              <p className="font-serif text-4xl text-gold-deep">{rating}</p>
              <p className="mt-1 text-xs uppercase tracking-[0.15em] text-ink-muted">
                {count}+ reviews · {source}
              </p>
            </div>
            <Button
              href={siteConfig.social.googleReviews}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="md"
            >
              Alle reviews
              <ArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </FadeUp>
        )}
      </div>

      {!compact && (
        <FadeUp delay={0.3} className="mt-14">
          <Button
            href={siteConfig.social.googleReviews}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            size="lg"
          >
            Bekijk alle reviews op Google
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Button>
        </FadeUp>
      )}
    </Section>
  );
}
