import { Button } from "@/components/ui/Button";
import { FadeUp } from "@/components/ui/FadeUp";
import { Section, SectionHeader } from "@/components/ui/Section";
import { SocialFollow } from "@/components/ui/SocialFollow";
import { siteConfig } from "@/lib/site-config";
import { Clock, Mail, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";

export function Contact() {
  const { contact, openingHours } = siteConfig;

  return (
    <Section>
      <FadeUp>
        <SectionHeader
          eyebrow="Contact"
          title="Bezoek ons in Zutphen"
          subtitle="Bel of app ons voor persoonlijk advies — wij helpen je graag met het plannen van je bezoek."
        />
      </FadeUp>

      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="space-y-10">
          <FadeUp delay={0.1}>
            <div className="space-y-8">
              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
                  Adres
                </p>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-3 inline-flex items-start gap-3 text-ink transition-colors hover:text-gold-deep"
                >
                  <MapPin
                    className="mt-1 h-4 w-4 shrink-0 text-gold"
                    aria-hidden
                  />
                  <span className="text-base leading-relaxed sm:text-lg">
                    {contact.address.full}
                  </span>
                </a>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
                  Telefoon
                </p>
                <a
                  href={contact.phoneHref}
                  className="group mt-3 inline-flex items-center gap-3 font-serif text-2xl text-ink transition-colors hover:text-gold-deep"
                >
                  <Phone className="h-4 w-4 text-gold" aria-hidden />
                  {contact.phone}
                </a>
              </div>

              <div>
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
                  E-mail
                </p>
                <a
                  href={contact.emailHref}
                  className="group mt-3 inline-flex items-center gap-3 text-base text-ink-muted transition-colors hover:text-gold-deep"
                >
                  <Mail className="h-4 w-4 text-gold" aria-hidden />
                  {contact.email}
                </a>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.15}>
            <div>
              <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
                <Clock className="h-3.5 w-3.5" aria-hidden />
                Openingstijden
              </p>
              <ul className="mt-5 space-y-4">
                {openingHours.map((slot) => (
                  <li
                    key={slot.days}
                    className="flex items-baseline justify-between gap-6 border-b border-stone pb-4 last:border-0"
                  >
                    <span className="text-sm text-ink sm:text-base">
                      {slot.days}
                    </span>
                    <span className="font-serif text-lg text-ink">
                      {slot.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button
                href={contact.phoneHref}
                variant="primary"
                size="lg"
              >
                <Phone className="h-4 w-4" aria-hidden />
                Bel ons
              </Button>
              <Button
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                WhatsApp
              </Button>
              <Button
                href={contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                size="lg"
              >
                <Navigation className="h-4 w-4" aria-hidden />
                Route
              </Button>
            </div>
            <SocialFollow className="mt-6 border-t border-stone pt-6" />
          </FadeUp>
        </div>

        <FadeUp delay={0.15}>
          <div className="overflow-hidden bg-stone">
            <iframe
              src={contact.mapsEmbedUrl}
              title={`Kaart met locatie van ${siteConfig.name} aan ${contact.address.full}`}
              className="aspect-square w-full lg:aspect-auto lg:min-h-[32rem]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </FadeUp>
      </div>
    </Section>
  );
}
