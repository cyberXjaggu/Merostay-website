import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center" | "right";
  size?: "sm" | "md" | "lg";
  tag?: "h1" | "h2" | "h3";
}

const sizeClasses = {
  sm: {
    title: "text-2xl sm:text-3xl",
    subtitle: "text-base",
  },
  md: {
    title: "text-3xl sm:text-4xl",
    subtitle: "text-lg",
  },
  lg: {
    title: "text-4xl sm:text-5xl lg:text-6xl",
    subtitle: "text-xl",
  },
};

const alignClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export function SectionHeading({
  title,
  subtitle,
  className,
  align = "left",
  size = "md",
  tag = "h2",
}: SectionHeadingProps) {
  const Tag = tag;

  return (
    <div className={cn("max-w-3xl", alignClasses[align], className)}>
      <Tag className={cn("font-bold tracking-tight text-foreground", sizeClasses[size].title)}>
        {title}
      </Tag>
      {subtitle && (
        <p className={cn("mt-4 text-secondary-text", sizeClasses[size].subtitle)}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function PageHeader({
  title,
  subtitle,
  className,
  action,
}: {
  title: string;
  subtitle?: string;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <header className={cn("mb-12", className)}>
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-2 text-lg text-secondary-text">{subtitle}</p>
          )}
        </div>
        {action && <div className="mt-4 sm:mt-0 flex-shrink-0">{action}</div>}
      </div>
    </header>
  );
}