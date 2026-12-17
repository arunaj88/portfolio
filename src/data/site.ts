import { profile } from "./resume";

/**
 * Site-level configuration (SEO, URLs).
 * Set NEXT_PUBLIC_SITE_URL in Vercel (or .env.local) to your production domain
 * so Open Graph images, canonical URLs and the sitemap use absolute URLs.
 */
export const siteConfig = {
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000",
  title: `${profile.name} — ${profile.title}`,
  shortTitle: profile.name,
  description:
    "Senior Mobile Engineer with 7+ years building enterprise Flutter and iOS applications — Dart, Swift, scalable architecture, App Store releases and real-time messaging. Based in Dubai, available immediately.",
  keywords: [
    "Arun Jayakumar",
    "Senior Flutter Developer",
    "Senior Mobile Engineer",
    "iOS Engineer",
    "Flutter",
    "Dart",
    "Swift",
    "SwiftUI",
    "Dubai",
    "UAE",
  ],
};
