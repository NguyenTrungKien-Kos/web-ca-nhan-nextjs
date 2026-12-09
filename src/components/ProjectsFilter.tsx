"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink, Filter } from "lucide-react";
import type { Project } from "@/types/portfolio";

interface ProjectsFilterProps {
  projects: Project[];
}

export default function ProjectsFilter({ projects }: ProjectsFilterProps) {
  const [selectedTag, setSelectedTag] = useState<string>("All");

  const filterTags: string[] = [
    "All",
    ...new Set(projects.flatMap((project) => project.tags)),
  ];

  const filteredProjects =
    selectedTag === "All"
      ? projects
      : projects.filter((project) => project.tags.includes(selectedTag));

  return (
    <section aria-labelledby="projects-filter-heading">
      <div className="mb-8 flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2 text-sm font-medium text-[#f0abfc]">
          <Filter className="h-4 w-4" aria-hidden="true" />
          <h2 id="projects-filter-heading">Filter by category</h2>
        </div>

        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2.5"
        >
          {filterTags.map((tag) => {
            const isSelected = selectedTag === tag;

            return (
              <button
                key={tag}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedTag(tag)}
                className={`cursor-pointer rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                  isSelected
                    ? "border-[#e879f9] bg-[#a21caf] text-white shadow-[0_0_12px_rgba(203,65,198,0.45)]"
                    : "border-slate-300/30 bg-[#1b073d]/80 text-[#f9f9f9] hover:border-[#cb41c6] hover:bg-[#270d54]"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mb-6 text-sm text-[#f9f9f9]/85" aria-live="polite">
        Showing {filteredProjects.length}{" "}
        {filteredProjects.length === 1 ? "project" : "projects"}
        {selectedTag !== "All" ? ` in "${selectedTag}"` : ""}.
      </p>

      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-8 text-center backdrop-blur-[2px]">
          <p className="text-base text-[#f9f9f9]/90">
            No projects found for category &ldquo;{selectedTag}&rdquo;.
          </p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {filteredProjects.map((project) => (
            <li
              key={project.id}
              className="flex flex-col rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-6 shadow-lg backdrop-blur-[2px] transition-colors hover:border-[#cb41c6]"
            >
              <Link
                href={`/projects/${project.slug}`}
                className="group mb-4 block overflow-hidden rounded-lg border border-slate-300/20"
              >
                <Image
                  src={project.image}
                  alt={`${project.title} preview`}
                  width={640}
                  height={360}
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105"
                />
              </Link>

              <p className="mb-2 text-xs font-medium text-[#f0abfc]">
                {project.role}
              </p>

              <h3 className="mb-2 text-xl font-bold text-[#f9f9f9]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors hover:text-[#f0abfc]"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mb-4 text-sm leading-relaxed text-[#f9f9f9]/90 sm:text-base">
                {project.description}
              </p>

              <ul
                aria-label={`Categories and tech stack for ${project.title}`}
                className="mb-5 flex flex-wrap gap-2"
              >
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[#cb41c6]/70 bg-[#270d54]/90 px-3 py-0.5 text-xs font-semibold text-[#f0abfc]"
                  >
                    {tag}
                  </li>
                ))}
                {project.techStack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-slate-300/25 bg-[#270d54]/60 px-3 py-0.5 text-xs font-medium text-[#f9f9f9]/90"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-300/15 pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#a21caf] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#86198f]"
                >
                  <span>View details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                {project.link ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} live demo in a new tab`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-4 py-2 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
                  >
                    <span>Play / Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}