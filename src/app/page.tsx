import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  FolderGit2,
  Mail,
  Music,
} from "lucide-react";
import Hero from "@/components/Hero";
import { blogs, projects } from "@/data/portfolioData";

const featuredProjects = projects.slice(0, 3);
const featuredBlogs = blogs.slice(0, 3);

export default function HomePage() {
  return (
    <div className="pb-14">
      <Hero />

      {/* Featured Projects */}
      <section
        aria-labelledby="home-projects-heading"
        className="mx-auto max-w-5xl px-4 py-10 md:py-12"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-pixel mb-2 text-[10px] tracking-wider text-[#f0abfc]">
              FEATURED WORK
            </p>
            <h2
              id="home-projects-heading"
              className="text-2xl font-bold tracking-tight text-[#f9f9f9] sm:text-3xl"
            >
              Featured Projects
            </h2>
          </div>

          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-4 py-2 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <FolderGit2 className="h-4 w-4" aria-hidden="true" />
            <span>View all projects</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <li
              key={project.id}
              className="flex flex-col rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-5 shadow-lg backdrop-blur-[2px] transition-colors hover:border-[#cb41c6]"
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
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              <ul
                aria-label={`Categories for ${project.title}`}
                className="mb-3 flex flex-wrap gap-2"
              >
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[#cb41c6]/60 bg-[#270d54]/85 px-3 py-0.5 text-xs font-medium text-[#f9f9f9]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <h3 className="mb-2 text-lg font-bold leading-snug text-[#f9f9f9]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="transition-colors hover:text-[#f0abfc]"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-[#f9f9f9]/90">
                {project.description}
              </p>

              <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-300/15 pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f0abfc] transition-colors hover:text-white"
                >
                  <span>Project details</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Play or open ${project.title} in a new tab`}
                  className="inline-flex items-center gap-1 rounded-md border border-slate-300/25 px-2.5 py-1 text-xs font-medium text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
                >
                  <span>Live demo</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Latest Blog Posts */}
      <section
        aria-labelledby="home-blog-heading"
        className="mx-auto max-w-5xl px-4 py-10 md:py-12"
      >
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-pixel mb-2 text-[10px] tracking-wider text-[#f0abfc]">
              TECHNICAL WRITING
            </p>
            <h2
              id="home-blog-heading"
              className="text-2xl font-bold tracking-tight text-[#f9f9f9] sm:text-3xl"
            >
              Latest Blog Posts
            </h2>
          </div>

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-4 py-2 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>View all posts</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {featuredBlogs.map((post) => (
            <li
              key={post.id}
              className="flex flex-col rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-5 shadow-lg backdrop-blur-[2px] transition-colors hover:border-[#cb41c6]"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="group mb-4 block overflow-hidden rounded-lg border border-slate-300/20"
              >
                <Image
                  src={post.image}
                  alt={`${post.title} banner`}
                  width={640}
                  height={360}
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              <div className="mb-2 flex flex-wrap items-center gap-3 text-xs text-[#f0abfc]">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  <time dateTime={post.publishedAt}>{post.publishedAt}</time>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              <h3 className="mb-2 text-lg font-bold leading-snug text-[#f9f9f9]">
                <Link
                  href={`/blog/${post.slug}`}
                  className="transition-colors hover:text-[#f0abfc]"
                >
                  {post.title}
                </Link>
              </h3>

              <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-[#f9f9f9]/90">
                {post.description}
              </p>

              <div className="mt-auto border-t border-slate-300/15 pt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#f0abfc] transition-colors hover:text-white"
                >
                  <span>Read article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Quick Navigation: Music & Contact */}
      <section
        aria-labelledby="home-explore-heading"
        className="mx-auto max-w-5xl px-4 py-10 md:py-12"
      >
        <h2 id="home-explore-heading" className="sr-only">
          Explore Music and Contact
        </h2>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <article className="flex flex-col justify-between rounded-2xl border border-slate-300/25 bg-[#1b073d]/75 p-6 shadow-lg backdrop-blur-[2px] transition-colors hover:border-[#cb41c6]">
            <div>
              <p className="font-pixel mb-2 text-[10px] tracking-wider text-[#f0abfc]">
                PLAYLIST // 3D PLAYER
              </p>
              <h3 className="mb-2 flex items-center gap-2 text-2xl font-bold text-[#f9f9f9]">
                <Music className="h-6 w-6 text-[#f0abfc]" aria-hidden="true" />
                <span>Music Corner</span>
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-[#f9f9f9]/90 sm:text-base">
                Listen to my favorite coding &amp; gaming tracks in the
                interactive 3D carousel audio player with keyboard controls.
              </p>
            </div>

            <div>
              <Link
                href="/music"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-5 py-2.5 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
              >
                <Music className="h-4 w-4" aria-hidden="true" />
                <span>Open Music Player</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-2xl border border-[#cb41c6]/45 bg-[#1b073d]/80 p-6 shadow-lg backdrop-blur-[2px] transition-colors hover:border-[#cb41c6]">
            <div>
              <p className="font-pixel mb-2 text-[10px] tracking-wider text-[#f0abfc]">
                GET IN TOUCH
              </p>
              <h3 className="mb-2 flex items-center gap-2 text-2xl font-bold text-[#f9f9f9]">
                <Mail className="h-6 w-6 text-[#f0abfc]" aria-hidden="true" />
                <span>Let&apos;s Collaborate</span>
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-[#f9f9f9]/90 sm:text-base">
                Interested in web development, Unity game projects, or AI
                research? Send me a message directly through the contact form.
              </p>
            </div>

            <div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg bg-[#a21caf] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#86198f]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Go to Contact Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}