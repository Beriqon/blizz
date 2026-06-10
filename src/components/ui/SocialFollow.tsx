import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/site-config";
import { FacebookIcon, InstagramIcon } from "@/components/ui/SocialIcons";

type SocialFollowProps = {
  variant?: "default" | "light";
  className?: string;
};

export function SocialFollow({
  variant = "default",
  className,
}: SocialFollowProps) {
  const { social } = siteConfig;
  const isLight = variant === "light";

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-x-4 gap-y-2",
        className,
      )}
    >
      <span
        className={cn(
          "text-xs",
          isLight ? "text-cream/45" : "text-ink-muted",
        )}
      >
        Volg ons op social media
      </span>
      <div className="flex items-center gap-3">
        <a
          href={social.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Volg Blizz op Facebook"
          className={cn(
            "transition-colors",
            isLight
              ? "text-cream/50 hover:text-blizz-red-light"
              : "text-ink-muted/70 hover:text-blizz-red",
          )}
        >
          <FacebookIcon className="h-4 w-4" />
        </a>
        <a
          href={social.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Volg Blizz op Instagram"
          className={cn(
            "transition-colors",
            isLight
              ? "text-cream/50 hover:text-blizz-red-light"
              : "text-ink-muted/70 hover:text-blizz-red",
          )}
        >
          <InstagramIcon className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
