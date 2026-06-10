import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";

export const siteMetadata = {
  title: "Blizz Zonnestudio Zutphen | Zonnebank & Verantwoord Zonnen",
  description:
    "Zonnestudio Blizz in het centrum van Zutphen. SVZ-lid, persoonlijk huidadvies en hygiënische zonnebanken. Beoordeling 4,8 op Google. Bel (0575) 51 96 54 voor een afspraak.",
  keywords: [
    "zonnestudio Zutphen",
    "zonnebank Zutphen",
    "solarium Zutphen",
    "verantwoord zonnen Zutphen",
    "SVZ zonnestudio Zutphen",
    "bruin worden Zutphen",
    "zonnestudio Spittaalstraat",
  ],
} as const;

export function createSiteMetadata(): Metadata {
  const { url, name } = siteConfig;

  return {
    metadataBase: new URL(url),
    title: {
      default: siteMetadata.title,
      template: `%s | ${name}`,
    },
    description: siteMetadata.description,
    keywords: [...siteMetadata.keywords],
    alternates: {
      canonical: "/",
    },
    openGraph: {
      type: "website",
      locale: "nl_NL",
      url,
      siteName: name,
      title: siteMetadata.title,
      description: siteMetadata.description,
      images: [
        {
          url: "/logo.png",
          alt: `${name} — logo`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: siteMetadata.title,
      description: siteMetadata.description,
      images: ["/logo.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function getLocalBusinessJsonLd() {
  const { contact, reviews, social, openingHoursSchema } = siteConfig;

  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${siteConfig.url}/#business`,
    name: siteConfig.legalName,
    description: siteMetadata.description,
    url: siteConfig.url,
    image: `${siteConfig.url}/logo.png`,
    telephone: contact.phoneHref.replace("tel:", ""),
    email: contact.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: contact.address.street,
      addressLocality: contact.address.city,
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.country,
    },
    openingHoursSpecification: openingHoursSchema.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [...slot.dayOfWeek],
      opens: slot.opens,
      closes: slot.closes,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: reviews.rating,
      reviewCount: reviews.count,
      bestRating: 5,
      worstRating: 1,
    },
    sameAs: [social.facebook, social.instagram, social.googleReviews],
    priceRange: "€",
  };
}
