import { siteConfig } from "@/lib/site-config";

export const faqItems = [
  {
    question: "Moet ik reserveren of kan ik gewoon binnenlopen?",
    answer: `Je hoeft niet te reserveren — je bent welkom tijdens onze openingstijden (${siteConfig.openingHours[0].hours} op doordeweekse dagen). Wil je persoonlijk huidadvies of een specifieke cabine? Bel ons op ${siteConfig.contact.phone} of stuur een WhatsApp-bericht, dan plannen we dat graag even met je af.`,
  },
  {
    question: "Welke zonnebank past bij mijn huidtype?",
    answer:
      "Bij je eerste bezoek bepalen we samen je huidtype. Op basis daarvan adviseren we welke cabine, sessieduur en frequentie voor jou verantwoord is. Zo zonnen je gericht — zonder te veel, te snel of in de verkeerde cabine.",
  },
  {
    question: "Hoe vaak en hoe lang mag ik zonnen?",
    answer:
      "Dat verschilt per huidtype, ervaring en gekozen cabine. Wij geven altijd persoonlijk advies en houden je sessies bij. Begin je net? Dan bouwen we rustig op. Al langer klant? Dan stemmen we af op wat jouw huid aankan.",
  },
  {
    question: "Is zonnen bij Blizz veilig en verantwoord?",
    answer:
      "Ja. Blizz is aangesloten bij Samenwerking Verantwoord Zonnen (SVZ) en al onze zonnebanken voldoen aan de Europese 0,3-norm — de UV-straling is gelimiteerd en vergelijkbaar met de Spaanse middagzon op het heetst van de dag.",
  },
  {
    question: "Hoe schoon zijn de cabines?",
    answer:
      "Na elke sessie reinigen en desinfecteren we cabines, bedden en contactpunten volgens SVZ-protocol. Hygiëne is bij ons geen detail, maar standaard — zodat je onbezorgd van je zonnesessie geniet.",
  },
  {
    question: "Vanaf welke leeftijd mag ik zonnen?",
    answer:
      "Vanaf 18 jaar, conform de wet en SVZ-richtlijnen. Jongeren onder die leeftijd worden bij ons niet toegelaten. Bij twijfel vragen wij om legitimatie.",
  },
] as const;

export function getFaqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
