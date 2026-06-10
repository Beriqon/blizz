import { Section, SectionHeader } from "@/components/ui/Section";
import { siteConfig } from "@/lib/site-config";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacyverklaring",
  description:
    "Privacyverklaring van Blizz Zonnestudio Zutphen. Lees welke gegevens wij verwerken, hoe wij omgaan met cookies en welke rechten u heeft.",
  alternates: {
    canonical: "/privacyverklaring",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const lastUpdated = "10 juni 2026";

export default function PrivacyPage() {
  const { contact, legalName } = siteConfig;

  return (
    <Section variant="stone" className="pt-28 sm:pt-32" narrow>
      <SectionHeader
        eyebrow="Juridisch"
        title="Privacyverklaring"
        subtitle={`Laatst bijgewerkt: ${lastUpdated}`}
      />

      <div className="space-y-8 text-base leading-relaxed text-ink-muted">
        <section className="space-y-3">
          <h3 className="font-serif text-xl text-ink">
            Over deze verklaring
          </h3>
          <p>
            {legalName} (&quot;Blizz&quot;, &quot;wij&quot;) hecht waarde aan uw
            privacy. In deze privacyverklaring leggen wij uit welke
            persoonsgegevens wij via deze website verwerken en met welk doel.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-semibold font-serif text-ink">
            Welke gegevens verwerken wij?
          </h3>
          <p>
            Deze website is een informatieve website. Wij bieden geen online
            contactformulier of boekingssysteem aan. Wij verzamelen via de
            website zelf geen persoonsgegevens, tenzij u zelf contact met ons
            opneemt.
          </p>
          <p>
            Wanneer u ons belt, een WhatsApp-bericht stuurt of een e-mail
            verstuurt, verwerken wij de gegevens die u daarbij deelt (zoals uw
            naam, telefoonnummer en de inhoud van uw bericht) uitsluitend om uw
            vraag te beantwoorden of een afspraak te plannen.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-semibold font-serif text-ink">Cookies</h3>
          <p>
            Deze website maakt alleen gebruik van technisch noodzakelijke
            cookies die nodig zijn voor een goede werking van de site. Wij
            plaatsen geen tracking- of advertentiecookies, tenzij wij dit in de
            toekomst expliciet aangeven en uw toestemming vragen waar dat
            wettelijk vereist is.
          </p>
          <p>
            Indien wij op een later moment analytische cookies willen inzetten
            (bijvoorbeeld om het gebruik van de website te verbeteren), zullen
            wij dit vooraf kenbaar maken en — waar nodig — uw toestemming
            vragen.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-semibold font-serif text-ink">
            Google Maps
          </h3>
          <p>
            Op onze contactpagina tonen wij een ingesloten kaart van Google
            Maps. Wanneer u deze kaart bekijkt, kan Google gegevens over uw
            bezoek verwerken, zoals uw IP-adres. Dit gebeurt buiten onze directe
            controle. Raadpleeg het{" "}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="border-b border-gold/40 text-ink transition-colors hover:border-gold hover:text-gold-deep"
            >
              privacybeleid van Google
            </a>{" "}
            voor meer informatie.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-semibold font-serif text-ink">
            Doel en bewaartermijn
          </h3>
          <p>
            Wij gebruiken contactgegevens alleen om met u te communiceren over
            uw bezoek of vraag. Wij bewaren deze gegevens niet langer dan
            noodzakelijk voor dat doel, tenzij een langere bewaartermijn
            wettelijk verplicht is.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-semibold font-serif text-ink">Uw rechten</h3>
          <p>
            Op grond van de Algemene Verordening Gegevensbescherming (AVG) heeft
            u het recht om uw persoonsgegevens in te zien, te laten corrigeren
            of te laten verwijderen. U kunt ook bezwaar maken tegen verwerking
            of verzoeken om beperking van de verwerking. Daarnaast heeft u het
            recht om een klacht in te dienen bij de Autoriteit Persoonsgegevens.
          </p>
        </section>

        <section className="space-y-3">
          <h3 className="text-xl font-semibold font-serif text-ink">Contact</h3>
          <p>
            Voor vragen over deze privacyverklaring of over de verwerking van
            uw persoonsgegevens kunt u contact met ons opnemen:
          </p>
          <ul className="list-disc space-y-1 pl-5">
            <li>
              E-mail:{" "}
              <a
                href={contact.emailHref}
                className="border-b border-gold/40 text-ink transition-colors hover:border-gold hover:text-gold-deep"
              >
                {contact.email}
              </a>
            </li>
            <li>Telefoon: {contact.phone}</li>
            <li>Adres: {contact.address.full}</li>
          </ul>
        </section>

        <p>
          <Link
            href="/"
            className="border-b border-gold/40 text-ink transition-colors hover:border-gold hover:text-gold-deep"
          >
            Terug naar de homepage
          </Link>
        </p>
      </div>
    </Section>
  );
}
