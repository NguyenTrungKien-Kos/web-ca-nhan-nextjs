import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, Calendar, Clock, Tag } from "lucide-react";
import { blogs, getBlogBySlug } from "@/data/portfolioData";

interface BlogDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return blogs.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
      description: "The requested blog article could not be found.",
    };
  }

  return {
    title: post.title,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.publishedAt,
      tags: post.tags,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 675,
          alt: `${post.title} cover image`,
        },
      ],
    },
  };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 md:py-16">
      <nav aria-label="Breadcrumb" className="mb-6">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-300/30 bg-[#1b073d]/80 px-4 py-2 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Blog</span>
        </Link>
      </nav>

      <article className="overflow-hidden rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 shadow-lg backdrop-blur-[2px]">
        <div className="border-b border-slate-300/20 bg-[#12052a]/70">
          <Image
            src={post.image}
            alt={`${post.title} cover image`}
            width={1200}
            height={675}
            priority
            className="aspect-video w-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8">
          <p className="font-pixel mb-3 text-[11px] leading-relaxed tracking-wider text-[#f0abfc]">
            PORTFOLIO // TECHNICAL ARTICLE
          </p>

          <h1 className="mb-4 text-2xl font-bold leading-snug tracking-tight text-[#f9f9f9] sm:text-4xl">
            {post.title}
          </h1>

          <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-[#f0abfc]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <time dateTime={post.publishedAt}>{post.publishedAt}</time>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" aria-hidden="true" />
              <span>{post.readTime}</span>
            </span>

            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>By Nguyen Trung Kien</span>
            </span>
          </div>

          <ul
            aria-label={`Topics for ${post.title}`}
            className="mb-6 flex flex-wrap gap-2"
          >
            {post.tags.map((tag) => (
              <li
                key={tag}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#cb41c6]/70 bg-[#270d54]/90 px-3 py-1 text-xs font-semibold text-[#f0abfc]"
              >
                <Tag className="h-3 w-3" aria-hidden="true" />
                <span>{tag}</span>
              </li>
            ))}
          </ul>

          <p className="mb-8 rounded-xl border border-[#cb41c6]/35 bg-[#270d54]/60 p-4 text-base leading-relaxed text-[#f9f9f9]/95 sm:p-5 sm:text-lg">
            {post.description}
          </p>

          <section aria-label="Article content" className="mb-8 space-y-5">
            {post.content.map((paragraph, index) => (
              <p
                key={`${post.id}-p-${index}`}
                className="text-base leading-relaxed text-[#f9f9f9]/90 sm:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </section>

          <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-300/20 pt-6">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300/35 bg-[#270d54]/80 px-4 py-2.5 text-sm font-semibold text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Articles</span>
            </Link>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-[#a21caf] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#86198f]"
            >
              <span>Discuss this topic</span>
            </Link>
          </footer>
        </div>
      </article>
    </div>
  );
}