import { Loader2 } from "lucide-react";

const SKELETON_CARDS = [1, 2, 3];

export default function Loading() {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-live="polite"
      className="mx-auto max-w-5xl px-4 py-10 md:py-16"
    >
      <div className="mb-10 rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 p-6 shadow-lg backdrop-blur-[2px] sm:p-8">
        <div className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-[#f0abfc]">
          <Loader2
            className="h-4 w-4 animate-spin motion-reduce:animate-none"
            aria-hidden="true"
          />
          <span className="font-pixel text-[10px] tracking-wider">
            LOADING PAGE...
          </span>
        </div>

        <div aria-hidden="true" className="space-y-3">
          <div className="h-8 w-2/3 animate-pulse rounded-lg bg-slate-300/20 motion-reduce:animate-none" />
          <div className="h-4 w-full max-w-xl animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
          <div className="h-4 w-4/5 max-w-lg animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
        </div>
      </div>

      <ul
        aria-hidden="true"
        className="grid grid-cols-1 gap-6 md:grid-cols-3"
      >
        {SKELETON_CARDS.map((item) => (
          <li
            key={item}
            className="flex flex-col rounded-2xl border border-slate-300/20 bg-[#1b073d]/70 p-5 shadow-lg"
          >
            <div className="mb-4 aspect-video w-full animate-pulse rounded-lg bg-slate-300/15 motion-reduce:animate-none" />
            <div className="mb-2 h-5 w-3/4 animate-pulse rounded bg-slate-300/20 motion-reduce:animate-none" />
            <div className="mb-2 h-4 w-full animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-slate-300/15 motion-reduce:animate-none" />
          </li>
        ))}
      </ul>
    </div>
  );
}