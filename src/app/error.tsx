"use client";

import { useEffect } from "react";
import Link from "next/link";
import { AlertCircle, House, RotateCcw } from "lucide-react";

interface ErrorPageProps {
  error: unknown;
  retry: () => void;
  reset: () => void;
}

export default function ErrorPage({ error, retry, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("Application route error:", error);
  }, [error]);

  const errorDigest =
    typeof error === "object" &&
    error !== null &&
    "digest" in error &&
    typeof error.digest === "string"
      ? error.digest
      : null;

  const handleRetry = () => {
    if (typeof retry === "function") {
      retry();
      return;
    }
    reset();
  };

  return (
    <div className="mx-auto flex max-w-3xl px-4 py-14 md:py-24">
      <section
        role="alert"
        aria-labelledby="error-page-heading"
        className="w-full rounded-2xl border border-rose-400/50 bg-[#1b073d]/85 p-6 text-center shadow-[0_0_24px_rgba(203,65,198,0.2)] backdrop-blur-[2px] sm:p-10"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-400/40 bg-rose-500/15">
          <AlertCircle className="h-8 w-8 text-rose-300" aria-hidden="true" />
        </div>

        <p className="font-pixel mb-3 text-[11px] leading-relaxed tracking-wider text-[#f0abfc]">
          SYSTEM // RUNTIME ERROR
        </p>

        <h1
          id="error-page-heading"
          className="mb-3 text-2xl font-bold tracking-tight text-[#f9f9f9] sm:text-3xl"
        >
          Something went wrong!
        </h1>

        <p className="mx-auto mb-6 max-w-xl text-sm leading-relaxed text-[#f9f9f9]/90 sm:text-base">
          An unexpected error occurred while rendering this page. You can try
          reloading the current section or return to the home page.
        </p>

        {errorDigest ? (
          <p className="mb-6 font-mono text-xs text-slate-300">
            Error ID: {errorDigest}
          </p>
        ) : null}

        <div className="flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleRetry}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#a21caf] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#86198f]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-5 py-2.5 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <House className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </section>
    </div>
  );
}