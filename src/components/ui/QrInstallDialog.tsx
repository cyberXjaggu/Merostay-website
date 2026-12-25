"use client";

import { useRef, useId } from "react";
import { QrCode, X } from "lucide-react";
import type { QrSvgData } from "@/lib/qr";
import { cn } from "@/lib/utils";

interface QrInstallDialogProps {
  playUrl: string;
  qrData: QrSvgData;
  triggerLabel?: string;
  triggerClassName?: string;
}

export function QrInstallDialog({
  playUrl,
  qrData,
  triggerLabel = "Scan to install",
  triggerClassName,
}: QrInstallDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const descId = useId();

  const openDialog = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
  };

  const closeDialog = () => {
    const dialog = dialogRef.current;
    if (dialog && dialog.open) {
      dialog.close();
    }
  };

  const handleClose = () => {
    requestAnimationFrame(() => {
      triggerRef.current?.focus();
    });
  };

  const handleBackdropClick = (event: React.MouseEvent<HTMLDialogElement>) => {
    if (event.target === dialogRef.current) {
      closeDialog();
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={openDialog}
        aria-haspopup="dialog"
        className={cn(
          "hidden md:inline-flex min-h-[44px] items-center gap-2 text-[15px] font-semibold text-primary hover:underline underline-offset-4 transition-colors",
          triggerClassName
        )}
      >
        <QrCode className="h-4.5 w-4.5 shrink-0" aria-hidden="true" />
        <span>{triggerLabel}</span>
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        aria-describedby={descId}
        onClose={handleClose}
        onClick={handleBackdropClick}
        className="fixed inset-0 m-auto w-[min(372px,calc(100%-2rem))] rounded-[24px] border border-border bg-white p-7 pt-9 sm:p-8 text-center text-dark-navy shadow-[0_32px_80px_rgba(7,23,48,0.28)] backdrop:bg-[#081C3F]/60 backdrop:backdrop-blur-[2px]"
      >
        <button
          type="button"
          onClick={closeDialog}
          aria-label="Close QR dialog"
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full text-secondary-text hover:bg-secondary hover:text-dark-navy transition-colors"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <h2
          id={titleId}
          className="text-2xl font-extrabold tracking-[-0.03em] text-dark-navy pr-6 pl-6"
        >
          Install on Android
        </h2>
        <p
          id={descId}
          className="mt-2.5 text-[15px] leading-relaxed text-secondary-text"
        >
          Scan this code with your phone camera to open Merostay on Google Play.
        </p>

        <div className="mx-auto mt-5 w-[228px] max-w-full rounded-2xl border border-border bg-white p-2 shadow-xs">
          <svg
            viewBox={qrData.viewBox}
            className="block h-auto w-full"
            role="img"
            aria-label="QR code linking to Merostay on Google Play"
            data-qr-destination={qrData.encodedUrl}
            shapeRendering="crispEdges"
          >
            <rect width={qrData.size} height={qrData.size} fill="#FFFFFF" />
            <path d={qrData.path} fill="#101F3F" />
          </svg>
        </div>

        <a
          href={playUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-[46px] w-full items-center justify-center rounded-xl bg-primary px-5 text-[15px] font-semibold text-white hover:bg-primary-hover transition-colors"
        >
          Open Google Play
        </a>

        <button
          type="button"
          onClick={closeDialog}
          className="mt-2 inline-flex min-h-[44px] w-full items-center justify-center rounded-xl text-sm font-semibold text-secondary-text hover:bg-secondary hover:text-dark-navy transition-colors"
        >
          Close
        </button>
      </dialog>
    </>
  );
}
