import { Suspense } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono, Press_Start_2P } from "next/font/google";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NeonClickEffect from "@/components/NeonClickEffect";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const pressStart2P = Press_Start_2P({
  weight: "400",
  variable: "--font-press-start-2p",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Nguyen Trung Kien | Portfolio",
    template: "%s | Nguyen Trung Kien",
  },
  description:
    "Personal portfolio of Nguyen Trung Kien, a Physics and Computer Science student at VNUHCM - University of Science. Explore Unity & web games, technical blog posts, music player, and contact.",
  icons: {
    icon: "/images/Logo.png",
    apple: "/images/Logo.png",
  },
  openGraph: {
    title: "Nguyen Trung Kien | Portfolio",
    description:
      "Personal portfolio of Nguyen Trung Kien — Physics & Computer Science student at VNUHCM - University of Science.",
    type: "website",
    locale: "en_US",
    siteName: "Nguyen Trung Kien Portfolio",
    images: [
      {
        url: "/images/Logo.png",
        width: 512,
        height: 512,
        alt: "Nguyen Trung Kien logo",
      },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${pressStart2P.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <NeonClickEffect />
        <Suspense
          fallback={
            <div
              className="h-[65px] border-b border-slate-300/20 bg-[#1b073d]/85"
              aria-hidden="true"
            />
          }
        >
          <Header />
        </Suspense>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}