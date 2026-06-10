import { FaqSection } from "@/components/sections/FaqSection";
import { TanningCarousel } from "@/components/sections/TanningCarousel";
import { FadeUp } from "@/components/ui/FadeUp";
import { Section, SectionHeader } from "@/components/ui/Section";

export function Zonnen() {
  return (
    <>
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <FadeUp>
            <SectionHeader
              eyebrow="Verantwoord zonnen"
              title="Veilig zonnen begint met goed advies"
            />
          </FadeUp>

          <div className="space-y-6 text-base leading-[1.8] text-ink-muted sm:text-lg">
            <FadeUp delay={0.1}>
              <p>
                Als SVZ-lid houdt Blizz Zonnestudio Zutphen zich aan de hoogste
                kwaliteitsnormen in de branche. Onze zonnebanken voldoen aan de
                Europese 0,3-norm: de UV-straling is gelimiteerd en vergelijkbaar
                met de Spaanse middagzon op het heetst van de dag.
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p>
                Voor elke klant geldt een persoonlijk huidadvies. We bepalen
                samen welk huidtype je hebt en hoe lang en hoe vaak zonnen
                verantwoord is voor jou. Jongeren onder de 18 jaar worden bij ons
                niet toegelaten — conform de wettelijke regels en SVZ-richtlijnen.
              </p>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p>
                Hygiëne is bij ons geen detail, maar een standaard. Cabines,
                apparatuur en de studio worden volgens vast protocol schoongemaakt
                en gedesinfecteerd. Zo geniet je onbezorgd van je zonnesessie.
              </p>
            </FadeUp>

            <FadeUp delay={0.25}>
              <p>
                Wil je meer weten over verantwoord zonnen? Bezoek{" "}
                <a
                  href="https://svzinfo.nl/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-b border-gold/40 text-ink transition-colors hover:border-gold hover:text-gold-deep"
                >
                  Samenwerking Verantwoord Zonnen
                </a>
                .
              </p>
            </FadeUp>
          </div>
        </div>
      </Section>

      <TanningCarousel showLink={false} />
      <FaqSection />
    </>
  );
}
