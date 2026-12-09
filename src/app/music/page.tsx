import type { Metadata } from "next";
import { Headphones } from "lucide-react";
import MusicPlayerSection from "@/components/MusicPlayerSection";
import { songs } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Music",
  description:
    "Listen to Nguyen Trung Kien's favorite playlist in an interactive 3D carousel audio player with keyboard controls.",
};

export default function MusicPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:py-16">
      <header className="mb-10 rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 p-6 shadow-lg backdrop-blur-[2px] sm:p-8">
        <p className="font-pixel mb-3 text-[11px] leading-relaxed tracking-wider text-[#f0abfc]">
          PORTFOLIO // MUSIC CORNER
        </p>

        <h1 className="mb-3 flex items-center gap-3 text-3xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl">
          <Headphones className="h-8 w-8 text-[#f0abfc]" aria-hidden="true" />
          <span>Music</span>
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-[#f9f9f9]/90">
          My go-to playlist while coding and building games. Browse the 3D
          carousel, pick a track below, or control playback directly with your
          keyboard.
        </p>
      </header>

      <MusicPlayerSection songs={songs} />
    </div>
  );
}