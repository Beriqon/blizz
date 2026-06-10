import { cn } from "@/lib/cn";
import type { ReactNode } from "react";

type SectionVariant = "default" | "stone" | "ink";

type SectionProps = {
  id?: string;
  children: ReactNode;
  className?: string;
  variant?: SectionVariant;
  narrow?: boolean;
};

export function Section({
  id,
  children,
  className,
  variant = "default",
  narrow = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "py-20 sm:py-24 lg:py-32",
        variant === "stone" && "bg-stone",
        variant === "ink" && "bg-ink text-cream",
        variant === "default" && "bg-cream",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto px-5 sm:px-8 lg:px-12",
          narrow ? "max-w-3xl" : "max-w-7xl",
        )}
      >
        {children}
      </div>
    </section>
  );
}

type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  className?: string;
  centered?: boolean;
  light?: boolean;
};

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className,
  centered = false,
  light = false,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-14 max-w-2xl",
        centered && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-4 text-[11px] font-medium uppercase tracking-[0.25em]",
            light ? "text-blizz-red-light" : "text-blizz-red",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-serif text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem]",
          light ? "text-cream" : "text-ink",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            light ? "text-cream/70" : "text-ink-muted",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
