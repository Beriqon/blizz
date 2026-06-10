import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import { MessageCircle, Phone } from "lucide-react";

export function StickyCTA() {
  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-stone/80 bg-cream/95 backdrop-blur-md md:hidden",
        "pb-[env(safe-area-inset-bottom)]",
      )}
      role="region"
      aria-label="Snel contact"
    >
      <div className="grid grid-cols-2 divide-x divide-stone/80">
        <a
          href={siteConfig.contact.phoneHref}
          className="flex h-14 items-center justify-center gap-2 bg-blizz-red text-xs font-semibold uppercase tracking-[0.1em] text-cream transition-colors hover:bg-blizz-red-light active:bg-blizz-red-light"
        >
          <Phone className="h-4 w-4" aria-hidden />
          Bel
        </a>
        <a
          href={siteConfig.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex h-14 items-center justify-center gap-2 bg-ink text-xs font-semibold uppercase tracking-[0.1em] text-cream transition-colors hover:bg-ink/90 active:bg-ink/80"
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
