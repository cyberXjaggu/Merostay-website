import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl" | "full";
}

const sizeClasses = {
  sm: "max-w-3xl",
  md: "max-w-5xl",
  lg: "max-w-[1200px]",
  xl: "max-w-7xl",
  full: "max-w-full",
};

export function Container({
  children,
  className,
  size = "lg",
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto px-4 sm:px-6 lg:px-8",
        sizeClasses[size],
        className
      )}
    >
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  variant = "default",
}: {
  children: ReactNode;
  className?: string;
  variant?: "default" | "muted" | "bordered";
}) {
  const variantClasses = {
    default: "",
    muted: "bg-muted",
    bordered: "border-t border-border",
  };

  return (
    <section
      className={cn(
        "py-12 sm:py-16 lg:py-20",
        variantClasses[variant],
        className
      )}
    >
      <Container>{children}</Container>
    </section>
  );
}