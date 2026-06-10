import { Zonnen } from "@/components/sections/Zonnen";
import { PageHero } from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Verantwoord Zonnen bij Blizz Zutphen",
  description:
    "SVZ-lid met persoonlijk huidadvies, Europese 0,3-norm en strikte hygiëne. Lees alles over verantwoord zonnen bij Blizz Zonnestudio Zutphen.",
  alternates: {
    canonical: "/zonnen",
  },
};

export default function ZonnenPage() {
  return (
    <>
      <PageHero
        eyebrow="Verantwoord zonnen"
        title="Advies op maat, conform SVZ-normen"
        description="Professioneel huidadvies en zonnebanken die voldoen aan de Europese veiligheidsnormen."
        imageSrc="/images/gallery-2.jpg"
        imageAlt="Zonnebankcabine bij Blizz Zonnestudio"
      />
      <Zonnen />
    </>
  );
}
