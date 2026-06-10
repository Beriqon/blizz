import { Gallery } from "@/components/sections/Gallery";
import { Reviews } from "@/components/sections/Reviews";
import { TanningCarousel } from "@/components/sections/TanningCarousel";
import { PageHero } from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio & Sfeer — Blizz Zonnestudio Zutphen",
  description:
    "Bekijk onze studio aan de Spittaalstraat in Zutphen. Warm, schoon en uitnodigend — midden in het centrum.",
  alternates: {
    canonical: "/studio",
  },
};

export default function StudioPage() {
  return (
    <>
      <PageHero
        eyebrow="De studio"
        title="Warm, schoon en uitnodigend"
        description="Een kijkje in Blizz — onze cabines, ontvangst en de sfeer midden in het centrum van Zutphen."
        imageSrc="/images/gallery-1.jpg"
        imageAlt="Ontvangst van Blizz Zonnestudio"
      />
      <Gallery />
      <TanningCarousel />
      <Reviews />
    </>
  );
}
