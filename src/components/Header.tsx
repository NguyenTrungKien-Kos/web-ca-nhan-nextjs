"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Blog", href: "/blog" },
  { label: "Music", href: "/music" },
  { label: "Contact", href: "/contact" },
];

function isActiveRoute(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMenuOpen]);

  const handleCloseMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300/20 bg-[#1b073d]/85 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:border focus:border-[#cb41c6] focus:bg-[#1b073d] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#f9f9f9]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5">
        <Link
          href="/"
          onClick={handleCloseMenu}
          className="inline-flex items-center gap-3 text-base font-bold tracking-tight text-[#f9f9f9] transition-colors hover:text-[#f0abfc] sm:text-lg"
        >
          <Image
            src="/images/Logo.png"
            alt="Nguyen Trung Kien logo"
            width={36}
            height={36}
            className="h-9 w-9 rounded-lg border border-[#cb41c6]/60 object-cover"
          />
          <span>Nguyen Trung Kien</span>
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-300/30 p-2 text-[#f9f9f9] transition-colors hover:border-[#cb41c6] hover:text-[#f0abfc] md:hidden"
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          {isMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>

        <nav aria-label="Primary navigation" className="hidden md:block">
          <ul className="flex items-center gap-6">
            {NAV_ITEMS.map((item) => {
              const active = isActiveRoute(pathname, item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`text-sm font-medium transition-colors hover:text-[#f0abfc] ${
                      active
                        ? "text-[#f0abfc] underline decoration-[#cb41c6] decoration-2 underline-offset-8"
                        : "text-[#f9f9f9]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile navigation"
        className={`${
          isMenuOpen ? "block" : "hidden"
        } border-t border-slate-300/20 bg-[#1b073d]/95 px-4 py-3 md:hidden`}
      >
        <ul className="flex flex-col gap-2">
          {NAV_ITEMS.map((item) => {
            const active = isActiveRoute(pathname, item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={handleCloseMenu}
                  className={`block rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[#270d54] hover:text-[#f0abfc] ${
                    active
                      ? "border-l-2 border-[#cb41c6] bg-[#270d54] text-[#f0abfc]"
                      : "text-[#f9f9f9]"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}