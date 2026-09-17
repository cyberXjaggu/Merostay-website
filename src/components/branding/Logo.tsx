"use client";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  variant?: "default" | "light" | "dark";
  size?: "sm" | "md" | "lg";
}

export function Logo({
  className,
  variant = "default",
  size = "md",
}: LogoProps) {
  const sizeClasses = {
    sm: "h-6 w-auto",
    md: "h-8 w-auto",
    lg: "h-10 w-auto",
  };

  const colorClasses = {
    default: "text-primary",
    light: "text-primary-foreground",
    dark: "text-primary",
  };

  return (
    <svg
      className={cn(
        "flex-shrink-0",
        sizeClasses[size],
        colorClasses[variant],
        className
      )}
      viewBox="0 0 120 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
    >
      <rect
        x="0"
        y="0"
        width="40"
        height="40"
        rx="10"
        fill="currentColor"
      />
      <path
        d="M10 20L18 28L30 16"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="48"
        y="28"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="24"
        fontWeight="700"
        fill="currentColor"
        letterSpacing="-0.5"
      >
        Merostay
      </text>
    </svg>
  );
}

export function LogoIcon({
  className,
  variant = "default",
  size = "md",
}: LogoProps) {
  const sizeClasses = {
    sm: "h-6 w-6",
    md: "h-8 w-8",
    lg: "h-10 w-10",
  };

  const colorClasses = {
    default: "text-primary",
    light: "text-primary-foreground",
    dark: "text-primary",
  };

  return (
    <svg
      className={cn(
        "flex-shrink-0",
        sizeClasses[size],
        colorClasses[variant],
        className
      )}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      role="img"
    >
      <rect
        x="0"
        y="0"
        width="40"
        height="40"
        rx="10"
        fill="currentColor"
      />
      <path
        d="M10 20L18 28L30 16"
        stroke="white"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}