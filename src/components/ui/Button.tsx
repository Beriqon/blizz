import { cn } from "@/lib/cn";
import type { ComponentPropsWithoutRef } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "light";
type ButtonSize = "sm" | "md" | "lg";

type ButtonProps = ComponentPropsWithoutRef<"a"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-blizz-red text-cream hover:bg-blizz-red-light focus-visible:ring-blizz-red",
  secondary:
    "border border-ink/15 bg-transparent text-ink hover:border-gold hover:text-gold-deep focus-visible:ring-gold",
  ghost: "text-ink hover:text-gold-deep focus-visible:ring-gold",
  light:
    "border border-cream/30 bg-cream/5 text-cream hover:border-cream/50 hover:bg-cream/10 focus-visible:ring-gold-light",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs gap-1.5 tracking-wide uppercase",
  md: "h-11 px-6 text-xs gap-2 tracking-wide uppercase",
  lg: "h-12 px-8 text-xs gap-2.5 tracking-[0.15em] uppercase",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: ButtonProps) {
  return (
    <a
      className={cn(
        "inline-flex items-center justify-center font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
        variantStyles[variant],
        sizeStyles[size],
        className,
      )}
      {...props}
    />
  );
}
