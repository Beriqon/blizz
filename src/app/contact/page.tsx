import { Contact } from "@/components/sections/Contact";
import { PageHero } from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact & Bezoek — Blizz Zonnestudio Zutphen",
  description:
    "Bezoek Blizz aan Spittaalstraat 18 in Zutphen. Bel (0575) 51 96 54 of stuur een WhatsApp voor persoonlijk advies.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Kom langs in het centrum"
        description="Spittaalstraat 18, Zutphen. Ruime openingstijden, ook in het weekend."
        imageSrc="/images/hero.jpg"
        imageAlt="Blizz Zonnestudio Zutphen"
      />
      <Contact />
    </>
  );
}
