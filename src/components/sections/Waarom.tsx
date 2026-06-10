import { FadeUp } from "@/components/ui/FadeUp";
import { Section, SectionHeader } from "@/components/ui/Section";

const pillars = [
  {
    number: "01",
    title: "SVZ-lid",
    description:
      "Aangesloten bij Samenwerking Verantwoord Zonnen. Wij volgen de Code voor de Praktijkuitoefening: kwaliteit, veiligheid en hygiëne staan voorop.",
  },
  {
    number: "02",
    title: "Persoonlijk advies",
    description:
      "Voor je eerste sessie bespreken we je huidtype en bruiningswens. Zo krijg je precies de zonbehandeling die bij jou past — nooit te veel, altijd verantwoord.",
  },
  {
    number: "03",
    title: "Hygiëne & comfort",
    description:
      "Onze cabines worden na elke sessie grondig gereinigd en gedesinfecteerd. Je stapt binnen in een schone, warme en ontspannen omgeving.",
  },
  {
    number: "04",
    title: "Centraal in Zutphen",
    description:
      "Gelegen aan Spittaalstraat 18, midden in het centrum. Makkelijk bereikbaar, ruime openingstijden — ook in het weekend.",
  },
] as const;

export function Waarom() {
  return (
    <Section>
      <FadeUp>
        <SectionHeader
          eyebrow="Waarom Blizz"
          title="Vier pijlers waar we niet van afwijken"
        />
      </FadeUp>

      <div className="grid gap-px bg-stone sm:grid-cols-2">
        {pillars.map((item, index) => (
          <FadeUp key={item.number} delay={0.08 + index * 0.05}>
            <div className="flex h-full flex-col bg-cream p-8 sm:p-10 lg:p-12">
              <span className="font-serif text-4xl font-light text-gold/40">
                {item.number}
              </span>
              <h3 className="mt-6 font-serif text-xl text-ink sm:text-2xl">
                {item.title}
              </h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-muted sm:text-base">
                {item.description}
              </p>
            </div>
          </FadeUp>
        ))}
      </div>
    </Section>
  );
}
