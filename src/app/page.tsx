import { Hero } from "@/components/sections/Hero";
import {
  HomeContactCTA,
  HomeExplore,
  HomeIntro,
} from "@/components/sections/HomeSections";
import { Reviews } from "@/components/sections/Reviews";
import { TanningCarousel } from "@/components/sections/TanningCarousel";
import { siteMetadata } from "@/lib/seo";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: siteMetadata.title,
  description: siteMetadata.description,
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Hero />
      <HomeIntro />
      <TanningCarousel />
      <HomeExplore />
      <Reviews />
      <HomeContactCTA />
    </>
  );
}
