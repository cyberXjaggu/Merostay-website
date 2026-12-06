"use client";

import { useActionState } from "react";
import {
  requestPublicAccountDeletionAction,
} from "@/app/delete-account/actions";
import type { PublicDeletionActionState } from "@/lib/account-deletion";
import { SUPPORT_EMAIL } from "@/lib/constants";
import {
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Lock,
  Trash2,
} from "lucide-react";

const initialState: PublicDeletionActionState = {
  status: "idle",
  message: "",
};

export function DeleteAccountForm() {
  const [state, formAction, isPending] = useActionState(
    requestPublicAccountDeletionAction,
    initialState
  );

  if (state.status === "success" || state.status === "partial_cleanup") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 sm:p-6 space-y-3"
      >
        <div className="flex items-center gap-2.5 text-emerald-900">
          <CheckCircle2
            className="h-6 w-6 shrink-0 text-emerald-600"
            aria-hidden="true"
          />
          <h3 className="text-base font-bold">Account Deletion Completed</h3>
        </div>
        <p className="text-xs sm:text-sm text-emerald-950 leading-relaxed">
          {state.message}
        </p>
        {state.jobReference ? (
          <p className="text-xs font-mono text-emerald-800">
            Reference ID: {state.jobReference}
          </p>
        ) : null}
        <p className="text-xs text-emerald-800 pt-1">
          Questions about data erasure? Contact{" "}
          <a
            href={`mailto:${SUPPORT_EMAIL}`}
            className="underline font-semibold"
          >
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      {state.status === "error" && state.message ? (
        <div
          role="alert"
          aria-live="polite"
          className="rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs sm:text-sm text-red-800 flex items-start gap-2.5"
        >
          <AlertTriangle
            className="h-4 w-4 shrink-0 mt-0.5 text-red-600"
            aria-hidden="true"
          />
          <span>{state.message}</span>
        </div>
      ) : null}

      <div className="space-y-1.5">
        <label
          htmlFor="deletion-email"
          className="block text-xs sm:text-sm font-semibold text-dark-navy"
        >
          Registered Email Address
        </label>
        <input
          id="deletion-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-dark-navy placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="deletion-password"
          className="block text-xs sm:text-sm font-semibold text-dark-navy"
        >
          Current Password (Ownership Verification)
        </label>
        <div className="relative">
          <Lock
            className="h-4 w-4 text-slate-400 absolute left-3.5 top-3.5"
            aria-hidden="true"
          />
          <input
            id="deletion-password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="Enter your Merostay password"
            className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white pl-10 pr-3.5 py-2.5 text-sm text-dark-navy placeholder:text-slate-400 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="deletion-phrase"
          className="block text-xs sm:text-sm font-semibold text-dark-navy"
        >
          Type{" "}
          <span className="font-mono text-red-600 font-bold">
            DELETE MY ACCOUNT
          </span>{" "}
          to confirm
        </label>
        <input
          id="deletion-phrase"
          name="confirmPhrase"
          type="text"
          required
          autoComplete="off"
          placeholder="DELETE MY ACCOUNT"
          className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-mono text-dark-navy placeholder:text-slate-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/20"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-secondary-text cursor-pointer pt-1">
        <input
          type="checkbox"
          name="acknowledged"
          required
          className="mt-0.5 h-4 w-4 rounded border-slate-300 text-red-600 focus:ring-red-600 shrink-0"
        />
        <span className="leading-relaxed">
          I understand that deleting my Merostay account is permanent and
          irreversible, and removes my profile, property listings, photos,
          optional verification documents, saved places, and push tokens.
        </span>
      </label>

      <button
        type="submit"
        disabled={isPending}
        className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 hover:bg-red-700 disabled:opacity-60 px-4 py-3 text-sm font-semibold text-white transition-colors shadow-xs cursor-pointer"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Verifying & Deleting Account...</span>
          </>
        ) : (
          <>
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            <span>Verify & Permanently Delete My Account</span>
          </>
        )}
      </button>
    </form>
  );
}
