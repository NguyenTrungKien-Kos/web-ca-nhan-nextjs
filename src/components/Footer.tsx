import Link from "next/link";
import { Code2, ExternalLink, Mail } from "lucide-react";

interface FooterLink {
  label: string;
  href: string;
}

const QUICK_LINKS: FooterLink[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Music", href: "/music" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-slate-300/20 bg-[#1b073d]/85 py-8 backdrop-blur-sm">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 px-4 text-center md:flex-row md:text-left">
        <div>
          <p className="text-sm font-semibold text-[#f9f9f9]">
            © 2026 Nguyen Trung Kien
          </p>
          <p className="mt-1 text-xs text-[#f9f9f9]/80">
            VNUHCM - University of Science · Built with Next.js &amp; Tailwind CSS
          </p>
        </div>

        <nav aria-label="Footer navigation">
          <ul className="flex flex-wrap items-center justify-center gap-4 text-sm">
            {QUICK_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-[#f9f9f9]/90 transition-colors hover:text-[#f0abfc]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/NguyenTrungKien-Kos"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300/25 px-3 py-1.5 text-xs font-medium text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <Code2 className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
            <ExternalLink className="h-3 w-3 opacity-80" aria-hidden="true" />
          </a>

          <Link
            href="/contact"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#cb41c6]/60 bg-[#270d54]/80 px-3 py-1.5 text-xs font-medium text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Message</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}