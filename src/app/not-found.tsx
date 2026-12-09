import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, FolderGit2, House, SearchX } from "lucide-react";

export const metadata: Metadata = {
  title: "404 - Page Not Found",
  description: "The page or resource you requested could not be found.",
};

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl px-4 py-14 md:py-24">
      <section
        aria-labelledby="not-found-heading"
        className="w-full rounded-2xl border border-[#cb41c6]/45 bg-[#1b073d]/85 p-6 text-center shadow-[0_0_28px_rgba(203,65,198,0.25)] backdrop-blur-[2px] sm:p-10"
      >
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#cb41c6]/60 bg-[#270d54]/90">
          <SearchX className="h-8 w-8 text-[#f0abfc]" aria-hidden="true" />
        </div>

        <p className="font-pixel mb-3 text-xs leading-relaxed tracking-widest text-[#f0abfc] sm:text-sm">
          ERROR 404 // NOT FOUND
        </p>

        <h1
          id="not-found-heading"
          className="mb-3 text-2xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl"
        >
          Page Not Found
        </h1>

        <p className="mx-auto mb-8 max-w-xl text-sm leading-relaxed text-[#f9f9f9]/90 sm:text-base">
          Sorry, the page, project, or blog article you are looking for does not
          exist or may have been moved.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-[#a21caf] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#86198f]"
          >
            <House className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-5 py-2.5 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            <span>Browse Projects</span>
          </Link>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-5 py-2.5 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Read Blog</span>
          </Link>
        </div>
      </section>
    </div>
  );
}