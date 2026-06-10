import { FadeUp } from "@/components/ui/FadeUp";
import { Section, SectionHeader } from "@/components/ui/Section";
import Image from "next/image";

export function Over() {
  return (
    <>
      <Section>
        <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeUp>
            <SectionHeader
              eyebrow="Over Blizz"
              title="Zonnestudio met persoonlijke aandacht"
            />
          </FadeUp>

          <div className="space-y-6 text-base leading-[1.8] text-ink-muted sm:text-lg">
            <FadeUp delay={0.1}>
              <p>
                Door haar licht, warmte en energie is de zon de grondslag van het
                leven. Bij Blizz Zonnestudio in Zutphen geloven we dat een moment
                onder de zonnebank meer is dan alleen kleur op je huid — het is een
                pauze voor lichaam en geest.
              </p>
            </FadeUp>

            <FadeUp delay={0.15}>
              <p>
                Al meer dan twintig jaar verwelkomen wij bewoners en bezoekers van
                Zutphen in onze studio aan de Spittaalstraat. Of je nu komt voor een
                natuurlijke glow, wat extra energie in de donkere maanden, of
                simpelweg een moment van rust: bij Blizz staat persoonlijke aandacht
                centraal.
              </p>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p>
                Onze studio is aangesloten bij Samenwerking Verantwoord Zonnen
                (SVZ). Dat betekent: professioneel advies, strikte hygiëne en
                zonnebanken die voldoen aan de Europese veiligheidsnormen. Zo zonn
                je met een gerust hart.
              </p>
            </FadeUp>
          </div>
        </div>
      </Section>

      <Section variant="stone" className="!py-0">
        <div className="grid lg:grid-cols-2">
          <FadeUp className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[32rem]">
            <Image
              src="/images/gallery-1.jpg"
              alt="Ontvangst van Blizz Zonnestudio aan de Spittaalstraat in Zutphen"
              fill
              loading="lazy"
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </FadeUp>

          <div className="flex flex-col justify-center px-5 py-16 sm:px-8 lg:px-16 lg:py-24">
            <FadeUp>
              <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-gold">
                Onze belofte
              </p>
              <blockquote className="mt-6 font-serif text-2xl font-light leading-snug text-ink sm:text-3xl">
                &ldquo;Elke klant verdient hetzelfde: een schone cabine, eerlijk
                advies en de tijd om even tot rust te komen.&rdquo;
              </blockquote>
              <p className="mt-8 text-sm leading-relaxed text-ink-muted">
                Dat is geen marketingbelofte — het is hoe we al jaren werken.
                Onze vaste klanten komen terug omdat ze weten wat ze kunnen
                verwachten.
              </p>
            </FadeUp>
          </div>
        </div>
      </Section>
    </>
  );
}
