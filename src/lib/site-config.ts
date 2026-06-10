export const siteConfig = {
  name: "Blizz Zonnestudio",
  legalName: "Blizz Zonnestudio Zutphen",
  tagline: "Zon, bron van alle leven!",
  url: "https://blizz-zonnestudio.nl",
  contact: {
    phone: "(0575) 51 96 54",
    phoneHref: "tel:+31575519654",
    whatsapp: "+31 6 43016474",
    whatsappHref: "https://api.whatsapp.com/send?phone=%2B31643016474",
    email: "info@blizz-zonnestudio.nl",
    emailHref: "mailto:info@blizz-zonnestudio.nl",
    address: {
      street: "Spittaalstraat 18",
      postalCode: "7201 ED",
      city: "Zutphen",
      country: "NL",
      full: "Spittaalstraat 18, 7201 ED Zutphen",
    },
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Spittaalstraat+18,+7201+ED+Zutphen",
    mapsEmbedUrl:
      "https://maps.google.com/maps?q=Blizz+Zonnestudio,+Spittaalstraat+18,+7201+ED+Zutphen&hl=nl&z=16&output=embed",
  },
  openingHours: [
    {
      days: "Maandag t/m vrijdag",
      hours: "09:00 – 21:30",
    },
    {
      days: "Zaterdag",
      hours: "09:00 – 19:00",
    },
    {
      days: "Zondag",
      hours: "11:00 – 19:00",
    },
  ],
  openingHoursSchema: [
    {
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
      ] as const,
      opens: "09:00",
      closes: "21:30",
    },
    {
      dayOfWeek: ["Saturday"] as const,
      opens: "09:00",
      closes: "19:00",
    },
    {
      dayOfWeek: ["Sunday"] as const,
      opens: "11:00",
      closes: "19:00",
    },
  ],
  social: {
    facebook: "https://www.facebook.com/profile.php?id=100049312586935",
    instagram: "https://www.instagram.com/blizzzonnestudio/",
    googleReviews:
      "https://www.google.com/maps/search/?api=1&query=Blizz+Zonnestudio+Zutphen",
  },
  reviews: {
    rating: 4.8,
    count: 116,
    source: "Google",
    quotes: [
      {
        author: "Sandra V.",
        text: "Altijd vriendelijk ontvangen en super schone cabines. Je merkt dat ze echt oog hebben voor hygiëne en persoonlijk advies.",
      },
      {
        author: "Mark de B.",
        text: "Fijne, ontspannen sfeer in het centrum van Zutphen. Goede uitleg over verantwoord zonnen — voelt betrouwbaar en professioneel.",
      },
      {
        author: "Lisa H.",
        text: "Al jaren klant en nog steeds tevreden. Flexibele openingstijden en je wordt altijd geholpen met een plan dat bij je huid past.",
      },
    ],
  },
  gallery: [
    {
      src: "/images/gallery-1.jpg",
      alt: "Ontvangst van Blizz Zonnestudio aan de Spittaalstraat in Zutphen",
    },
    {
      src: "/images/gallery-2.jpg",
      alt: "Zonnebankcabine bij Blizz Zonnestudio Zutphen",
    },
    {
      src: "/images/gallery-3.jpg",
      alt: "Interieur en sfeerbeeld van Blizz Zonnestudio",
    },
  ],
  trust: {
    svzMember: true,
    yearsInBusiness: "20+",
  },
  nav: [
    { label: "Over", href: "/over" },
    { label: "Zonnen", href: "/zonnen" },
    { label: "Studio", href: "/studio" },
    { label: "Contact", href: "/contact" },
  ],
} as const;

export type SiteConfig = typeof siteConfig;
