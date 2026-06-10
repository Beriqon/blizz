import { Waarom } from "@/components/sections/Waarom";
import { Over } from "@/components/sections/Over";
import { PageHero } from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Over Blizz Zonnestudio Zutphen",
  description:
    "Al meer dan twintig jaar verwelkomen wij Zutphen in onze studio aan de Spittaalstraat. SVZ-lid, persoonlijk advies en strikte hygiëne.",
  alternates: {
    canonical: "/over",
  },
};

export default function OverPage() {
  return (
    <>
      <PageHero
        eyebrow="Over ons"
        title="Twintig jaar zonnestudio in Zutphen"
        description="Persoonlijke aandacht, een warme ontvangst en een studio waar hygiëne standaard is."
        imageSrc="/images/gallery-3.jpg"
        imageAlt="Interieur van Blizz Zonnestudio"
      />
      <Over />
      <Waarom />
    </>
  );
}
