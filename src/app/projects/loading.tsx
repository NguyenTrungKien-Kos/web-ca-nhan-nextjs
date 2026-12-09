import { FolderGit2, Loader2 } from "lucide-react";

const PROJECT_SKELETONS = [1, 2, 3, 4];
const FILTER_SKELETONS = [1, 2, 3];

export default function ProjectsLoading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className="mx-auto max-w-5xl px-4 py-10 md:py-16"
    >
      <div className="mb-10 rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 p-6 shadow-lg backdrop-blur-[2px] sm:p-8">
        <p className="font-pixel mb-3 text-[11px] leading-relaxed tracking-wider text-[#f0abfc]">
          PORTFOLIO // PROJECTS
        </p>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-3xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl">
            <FolderGit2 className="h-8 w-8 text-[#f0abfc]" aria-hidden="true" />
            <span>Projects</span>
          </div>

          <div className="inline-flex items-center gap-2 text-sm font-medium text-[#f0abfc]">
            <Loader2
              className="h-4 w-4 animate-spin motion-reduce:animate-none"
              aria-hidden="true"
            />
            <span>Loading projects...</span>
          </div>
        </div>

        <div aria-hidden="true" className="space-y-2">
          <div className="h-4 w-full max-w-2xl animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
          <div className="h-4 w-3/4 max-w-xl animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="mb-8 flex flex-wrap items-center justify-between gap-4"
      >
        <div className="h-5 w-40 animate-pulse rounded bg-slate-300/20 motion-reduce:animate-none" />
        <div className="flex gap-2.5">
          {FILTER_SKELETONS.map((item) => (
            <div
              key={item}
              className="h-9 w-20 animate-pulse rounded-lg border border-slate-300/20 bg-[#1b073d]/70 motion-reduce:animate-none"
            />
          ))}
        </div>
      </div>

      <ul
        aria-hidden="true"
        className="grid grid-cols-1 gap-6 md:grid-cols-2"
      >
        {PROJECT_SKELETONS.map((item) => (
          <li
            key={item}
            className="flex flex-col rounded-2xl border border-slate-300/20 bg-[#1b073d]/70 p-6 shadow-lg"
          >
            <div className="mb-4 aspect-video w-full animate-pulse rounded-lg bg-slate-300/15 motion-reduce:animate-none" />
            <div className="mb-2 h-4 w-1/2 animate-pulse rounded bg-slate-300/20 motion-reduce:animate-none" />
            <div className="mb-3 h-6 w-3/4 animate-pulse rounded bg-slate-300/20 motion-reduce:animate-none" />
            <div className="mb-2 h-4 w-full animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
            <div className="mb-5 h-4 w-5/6 animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
            <div className="mt-auto flex items-center justify-between border-t border-slate-300/15 pt-4">
              <div className="h-9 w-28 animate-pulse rounded-lg bg-slate-300/20 motion-reduce:animate-none" />
              <div className="h-9 w-28 animate-pulse rounded-lg bg-slate-300/20 motion-reduce:animate-none" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}