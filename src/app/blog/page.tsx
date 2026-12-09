import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen, Calendar, Clock } from "lucide-react";
import { blogs } from "@/data/portfolioData";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Technical articles on Physics-Informed Neural Networks, RAG, Game AI, inference architectures, and Variational Quantum Eigensolvers by Nguyen Trung Kien.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:py-16">
      <header className="mb-10 rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 p-6 shadow-lg backdrop-blur-[2px] sm:p-8">
        <p className="font-pixel mb-3 text-[11px] leading-relaxed tracking-wider text-[#f0abfc]">
          PORTFOLIO // TECHNICAL BLOG
        </p>

        <h1 className="mb-3 flex items-center gap-3 text-3xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl">
          <BookOpen className="h-8 w-8 text-[#f0abfc]" aria-hidden="true" />
          <span>Blog</span>
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-[#f9f9f9]/90">
          Notes and deep dives on scientific machine learning, AI systems
          architecture, game AI, and hybrid quantum algorithms. Showing all{" "}
          {blogs.length} published articles.
        </p>
      </header>

      <section aria-labelledby="blog-list-heading">
        <h2 id="blog-list-heading" className="sr-only">
          All Technical Articles
        </h2>

        <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((post) => (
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
                  alt={`${post.title} cover image`}
                  width={640}
                  height={360}
                  className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105 group-focus-visible:scale-105"
                />
              </Link>

              <div className="mb-3 flex flex-wrap items-center gap-3 text-xs text-[#f0abfc]">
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

              <p className="mb-4 flex-1 text-sm leading-relaxed text-[#f9f9f9]/90">
                {post.description}
              </p>

              <ul
                aria-label={`Topics for ${post.title}`}
                className="mb-5 flex flex-wrap gap-2"
              >
                {post.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-[#cb41c6]/60 bg-[#270d54]/85 px-2.5 py-0.5 text-xs font-medium text-[#f9f9f9]"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="mt-auto border-t border-slate-300/15 pt-4">
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#a21caf] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#86198f]"
                >
                  <span>Read article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}