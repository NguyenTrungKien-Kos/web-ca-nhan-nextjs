import type { Metadata } from "next";
import Link from "next/link";
import {
  Code2,
  ExternalLink,
  FolderGit2,
  GraduationCap,
  Mail,
} from "lucide-react";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Nguyen Trung Kien for web development, Unity game projects, or collaboration opportunities.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:py-16">
      <header className="mb-10 rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 p-6 shadow-lg backdrop-blur-[2px] sm:p-8">
        <p className="font-pixel mb-3 text-[11px] leading-relaxed tracking-wider text-[#f0abfc]">
          PORTFOLIO // CONTACT
        </p>

        <h1 className="mb-3 flex items-center gap-3 text-3xl font-bold tracking-tight text-[#f9f9f9] sm:text-4xl">
          <Mail className="h-8 w-8 text-[#f0abfc]" aria-hidden="true" />
          <span>Contact</span>
        </h1>

        <p className="max-w-2xl text-base leading-relaxed text-[#f9f9f9]/90">
          Have a question about my web projects, Unity 2D games, or Physics + AI
          notes? Send a message directly using the form or reach out through the
          links below.
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.3fr] lg:items-start">
        <aside
          aria-labelledby="direct-contact-heading"
          className="rounded-2xl border border-slate-300/25 bg-[#1b073d]/80 p-6 shadow-lg backdrop-blur-[2px] sm:p-8"
        >
          <h2
            id="direct-contact-heading"
            className="mb-4 text-xl font-bold text-[#f9f9f9]"
          >
            Direct Channels
          </h2>

          <ul className="space-y-4 text-sm text-[#f9f9f9]/90">
            <li className="flex items-start gap-3">
              <GraduationCap
                className="mt-0.5 h-5 w-5 shrink-0 text-[#f0abfc]"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-[#f9f9f9]">
                  Nguyen Trung Kien
                </p>
                <p className="text-[#f9f9f9]/80">
                  Physics &amp; Computer Science · VNUHCM - University of Science
                </p>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <Code2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#f0abfc]"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-[#f9f9f9]">GitHub</p>
                <a
                  href="https://github.com/NguyenTrungKien-Kos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#f0abfc] underline-offset-4 transition-colors hover:underline"
                >
                  <span>github.com/NguyenTrungKien-Kos</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </li>

            <li className="flex items-start gap-3">
              <FolderGit2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#f0abfc]"
                aria-hidden="true"
              />
              <div>
                <p className="font-semibold text-[#f9f9f9]">
                  Explore More Work
                </p>
                <div className="mt-1 flex flex-wrap gap-3">
                  <Link
                    href="/projects"
                    className="text-[#f0abfc] underline-offset-4 transition-colors hover:underline"
                  >
                    View Projects
                  </Link>
                  <Link
                    href="/blog"
                    className="text-[#f0abfc] underline-offset-4 transition-colors hover:underline"
                  >
                    Read Blog
                  </Link>
                </div>
              </div>
            </li>
          </ul>
        </aside>

        <ContactForm />
      </div>
    </div>
  );
}