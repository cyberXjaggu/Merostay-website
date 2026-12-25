import Link from "next/link";
import { cn } from "@/lib/utils";
import { getValidatedPlayStore } from "@/lib/play-store";

interface GooglePlayButtonProps {
  variant?: "badge" | "primary";
  className?: string;
}

export function GooglePlayTriangle({ className = "h-6 w-6 shrink-0" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 27 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fill="#42C7FD"
        d="M1 1L15 15L1 29Q0 28 0 26V4Q0 2 1 1Z"
      />
      <path fill="#43CF89" d="M1 1Q2 0 4 1L20 10L15 15Z" />
      <path fill="#FFBC38" d="M15 15L20 10L25 13Q28 15 25 17L20 20Z" />
      <path fill="#FA5461" d="M15 15L20 20L4 29Q2 30 1 29Z" />
    </svg>
  );
}

export function GooglePlayButton({
  variant = "badge",
  className,
}: GooglePlayButtonProps) {
  const playStore = getValidatedPlayStore();

  if (!playStore.isValid || !playStore.href) {
    return (
      <div className={cn("inline-flex flex-col gap-1", className)}>
        <Link
          href="/download"
          className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl border border-border bg-secondary px-5 py-2.5 text-sm font-semibold text-dark-navy hover:bg-muted transition-colors"
        >
          <GooglePlayTriangle className="h-5 w-5" />
          <span>View Android install status</span>
        </Link>
        <span className="text-xs text-muted-text">
          Google Play link is temporarily unavailable.
        </span>
      </div>
    );
  }

  if (variant === "primary") {
    return (
      <a
        href={playStore.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(
          "inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-xl bg-primary px-6 py-2.5 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-primary-hover",
          className
        )}
      >
        <GooglePlayTriangle className="h-5 w-5" />
        <span>Get it on Google Play</span>
      </a>
    );
  }

  return (
    <a
      href={playStore.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex min-h-[52px] sm:min-h-[58px] items-center justify-center gap-3 rounded-xl bg-dark-navy px-4 sm:px-5 py-2 text-left text-white shadow-[0_6px_18px_-8px_rgba(16,31,63,0.45)] transition-colors hover:bg-[#19305D]",
        className
      )}
    >
      <GooglePlayTriangle className="h-6 w-6 sm:h-7 sm:w-7" />
      <span className="flex flex-col leading-[1.08]">
        <span className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-200 mb-0.5">
          Get it on
        </span>
        <span className="text-[18px] sm:text-[21px] font-semibold tracking-[-0.025em] whitespace-nowrap">
          Google Play
        </span>
      </span>
    </a>
  );
}
