import { siteConfig } from "@/lib/site-config";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";
import { Mail, MapPin, Phone, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const currentYear = new Date().getFullYear();

export function Footer() {
  const { contact, social, openingHours } = siteConfig;

  return (
    <footer className="border-t border-blizz-red/20 bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-10">
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt={siteConfig.name}
                width={40}
                height={40}
                className="h-10 w-10 object-contain"
              />
              <div className="leading-none">
                <p className="font-serif text-xl uppercase tracking-[0.06em] text-blizz-red-light">
                  BLIZZ
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-cream/50">
                  Zonnestudio Zutphen
                </p>
              </div>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-cream/60">
              Verantwoord zonnen in het centrum van Zutphen. Persoonlijk advies
              en strikte hygiëne sinds meer dan twintig jaar.
            </p>
            <div className="flex items-center gap-4">
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/50 transition-colors hover:text-blizz-red-light"
                aria-label="Facebook"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/50 transition-colors hover:text-blizz-red-light"
                aria-label="Instagram"
              >
                <InstagramIcon className="h-4 w-4" />
              </a>
              <a
                href={social.googleReviews}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream/50 transition-colors hover:text-blizz-red-light"
                aria-label="Google Reviews"
              >
                <Star className="h-4 w-4" aria-hidden />
              </a>
            </div>
          </div>

          <div>
            <h2 className="mb-5 text-[10px] font-medium uppercase tracking-[0.25em] text-blizz-red-light">
              Pagina&apos;s
            </h2>
            <ul className="space-y-3 text-sm text-cream/60">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-[10px] font-medium uppercase tracking-[0.25em] text-gold-light">
              Contact
            </h2>
            <ul className="space-y-3 text-sm text-cream/60">
              <li>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-start gap-2 transition-colors hover:text-cream"
                >
                  <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                  {contact.phone}
                </a>
              </li>
              <li>
                <a
                  href={contact.emailHref}
                  className="inline-flex items-start gap-2 transition-colors hover:text-cream"
                >
                  <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                  {contact.email}
                </a>
              </li>
              <li>
                <a
                  href={contact.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2 transition-colors hover:text-cream"
                >
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
                  {contact.address.full}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="mb-5 text-[10px] font-medium uppercase tracking-[0.25em] text-blizz-red-light">
              Openingstijden
            </h2>
            <ul className="space-y-3 text-sm text-cream/60">
              {openingHours.map((slot) => (
                <li key={slot.days}>
                  <span className="block text-cream/80">{slot.days}</span>
                  <span>{slot.hours}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-cream/40">
            &copy; {currentYear} {siteConfig.legalName}
          </p>

          <p className="text-xs text-cream/60">
            Powered by{" "}
            <span className="font-medium text-gold-light">Beriqon</span>
          </p>

          <div className="flex items-center gap-6 text-xs text-cream/40">
            <a
              href="https://svzinfo.nl/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-blizz-red-light"
            >
              SVZ-lid
            </a>
            <Link
              href="/privacyverklaring"
              className="transition-colors hover:text-blizz-red-light"
            >
              Privacyverklaring
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
