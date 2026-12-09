import { Suspense } from "react";
import type { Metadata } from "next";
import { FolderGit2 } from "lucide-react";
import GithubReposSection, {
  GithubReposSkeleton,
} from "@/components/GithubReposSection";
import ProjectsFilter from "@/components/ProjectsFilter";
import { projects } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Unity 2D games, web RPGs, hackathon prototypes, and open-source GitHub repositories built by Nguyen Trung Kien.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:py-16">
      <header className="mb-10 rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 p-6 shadow-lg backdrop-blur-[2px] sm:p-8">
        <p className="font-pixel mb-3 text-[11px] leading-relaxed tracking-wider text-[#f0abfc]">
          PORTFOLIO // PROJECTS
        </p>

        <h1 className="mb-3 flex items-center gap-3 text-3xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl">
          <FolderGit2 className="h-8 w-8 text-[#f0abfc]" aria-hidden="true" />
          <span>Projects</span>
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-[#f9f9f9]/90">
          A collection of games and web applications I built solo or with teams
          in hackathons and university courses. Filter by category or open any
          project for full details.
        </p>
      </header>

      <ProjectsFilter projects={projects} />

      <Suspense fallback={<GithubReposSkeleton />}>
        <GithubReposSection />
      </Suspense>
    </div>
  );
}