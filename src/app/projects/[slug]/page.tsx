import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Briefcase,
  CircleCheck,
  ExternalLink,
  Layers,
  Sparkles,
  Tag,
} from "lucide-react";
import { getProjectBySlug, projects } from "@/data/portfolioData";

interface ProjectDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
      description: "The requested project could not be found.",
    };
  }

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      images: [
        {
          url: project.image,
          width: 1200,
          height: 675,
          alt: `${project.title} preview`,
        },
      ],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: ProjectDetailPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:py-16">
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300/30 bg-[#1b073d]/80 px-4 py-2 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>
      </nav>

      <article className="overflow-hidden rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 shadow-lg backdrop-blur-[2px]">
        <div className="border-b border-slate-300/20 bg-[#12052a]/70">
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            width={1200}
            height={675}
            priority
            className="aspect-video w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <p className="font-pixel mb-3 text-[11px] leading-relaxed tracking-wider text-[#f0abfc]">
            PORTFOLIO // PROJECT DETAIL
          </p>

          <h1 className="mb-4 text-2xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl">
            {project.title}
          </h1>

          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/25 bg-[#270d54]/80 px-3 py-1 text-xs font-medium text-[#f0abfc]">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{project.role}</span>
            </span>

            {project.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#cb41c6]/70 bg-[#270d54]/90 px-3 py-1 text-xs font-semibold text-[#f0abfc]"
              >
                <Tag className="h-3 w-3" aria-hidden="true" />
                <span>{tag}</span>
              </span>
            ))}
          </div>

          <section aria-labelledby="project-overview-heading" className="mb-8">
            <h2
              id="project-overview-heading"
              className="mb-2 text-lg font-bold text-[#f9f9f9]"
            >
              Overview
            </h2>
            <p className="text-base leading-relaxed text-[#f9f9f9]/90">
              {project.description}
            </p>
          </section>

          <section aria-labelledby="project-highlights-heading" className="mb-8">
            <h2
              id="project-highlights-heading"
              className="mb-3 flex items-center gap-2 text-lg font-bold text-[#f9f9f9]"
            >
              <Sparkles className="h-5 w-5 text-[#f0abfc]" aria-hidden="true" />
              <span>Key Highlights</span>
            </h2>
            <ul className="space-y-2.5">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#f9f9f9]/90 sm:text-base"
                >
                  <CircleCheck
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#f0abfc]"
                    aria-hidden="true"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="project-tech-heading" className="mb-8">
            <h2
              id="project-tech-heading"
              className="mb-3 flex items-center gap-2 text-lg font-bold text-[#f9f9f9]"
            >
              <Layers className="h-5 w-5 text-[#f0abfc]" aria-hidden="true" />
              <span>Tech Stack</span>
            </h2>
            <ul className="flex flex-wrap gap-2.5">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="rounded-lg border border-slate-300/25 bg-[#270d54]/75 px-3.5 py-1.5 text-sm font-medium text-[#f9f9f9]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-300/20 pt-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-4 py-2.5 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Projects</span>
            </Link>

            {project.link ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.title} live demo in a new tab`}
                className="inline-flex items-center gap-2 rounded-lg bg-[#a21caf] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#86198f]"
              >
                <span>Play / Live Demo</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </div>
  );
}