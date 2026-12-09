import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FolderGit2, Mail } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="mx-auto grid max-w-5xl items-center gap-6 px-4 py-10 md:grid-cols-[1.3fr_0.9fr] md:py-16"
    >
      <div className="rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 p-6 shadow-lg backdrop-blur-[2px] sm:p-8">
        <p className="font-pixel mb-3 text-[11px] leading-relaxed tracking-wider text-[#f0abfc]">
          PORTFOLIO // NEXT.JS APP ROUTER
        </p>

        <h1
          id="hero-heading"
          className="mb-4 text-3xl leading-tight font-bold tracking-tight text-[#f9f9f9] sm:text-4xl lg:text-5xl"
        >
          Nguyen Trung Kien
        </h1>

        <p className="mb-6 text-base leading-relaxed text-[#f9f9f9]/95 sm:text-lg">
          Welcome to my portfolio! I am Nguyen Trung Kien, a final-year Physics
          and Computer Science student at VNUHCM - University of Science.
          I&apos;m passionate about building digital products that are both
          enjoyable and useful to people.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[#a21caf] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#86198f]"
          >
            <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            <span>Explore Projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-5 py-3 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Contact Me</span>
          </Link>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center rounded-2xl border border-[#cb41c6]/35 bg-[#1b073d]/75 p-6 text-center shadow-lg backdrop-blur-[2px]">
        <div className="relative mb-4 overflow-hidden rounded-2xl border-2 border-[#cb41c6]/70 shadow-[0_0_24px_rgba(203,65,198,0.35)]">
          <Image
            src="/images/Logo.png"
            alt="Nguyen Trung Kien personal emblem"
            width={200}
            height={200}
            loading="eager"
            fetchPriority="high"
            className="h-44 w-44 object-cover sm:h-52 sm:w-52"
          />
        </div>

        <p className="text-sm font-semibold text-[#f9f9f9]">
          VNUHCM - University of Science
        </p>
        <p className="mt-1 text-xs text-[#f0abfc]/90">
          Physics · Computer Science · Game &amp; Web Dev
        </p>
      </div>
    </section>
  );
}