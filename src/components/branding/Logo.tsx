import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "default" | "light" | "dark";
  size?: "sm" | "md" | "lg";
}

const iconSizeMap = {
  sm: { px: 28, className: "h-7 w-7" },
  md: { px: 38, className: "h-9 w-9 sm:h-10 sm:w-10" },
  lg: { px: 44, className: "h-11 w-11" },
} as const;

export function LogoIcon({
  className,
  size = "md",
}: LogoProps) {
  const { px, className: sizeClass } = iconSizeMap[size];

  return (
    <Image
      src="/branding/merostay-icon-128.png"
      alt=""
      width={px}
      height={px}
      sizes={`${px}px`}
      className={cn("shrink-0 object-contain", sizeClass, className)}
      aria-hidden="true"
    />
  );
}

export function Logo({
  className,
  variant = "default",
  size = "md",
}: LogoProps) {
  const textColor =
    variant === "light" ? "text-white" : "text-dark-navy";
  const textSize =
    size === "sm"
      ? "text-lg"
      : size === "lg"
      ? "text-2xl"
      : "text-[22px] sm:text-2xl";

  return (
    <span className={cn("inline-flex items-center gap-1.5 shrink-0", className)}>
      <LogoIcon size={size} variant={variant} />
      <span
        className={cn(
          "font-bold tracking-[-0.045em] leading-none",
          textSize,
          textColor
        )}
      >
        Merostay
      </span>
    </span>
  );
}
