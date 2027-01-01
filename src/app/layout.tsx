import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const SITE_URL = "https://diya-saadeh-portfolio.saadeh-diya.workers.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Diya Saadeh | Full-Stack & Cross-Platform Software Developer",
  description:
    "Portfolio of Diya Saadeh — Computer Information Systems graduate and software developer building multi-tenant SaaS systems, Harmony Taskbar for Windows 11, financial analytics terminals, and mobile applications.",
  keywords: [
    "Diya Saadeh",
    "Software Developer",
    "Full-Stack Developer",
    "Harmony Taskbar",
    "Windows 11 Taskbar",
    "Rust Direct2D",
    "Next.js",
    "TypeScript",
    "React",
    "NestJS",
    "PostgreSQL",
    "Kotlin",
    "Amman Jordan",
  ],
  authors: [{ name: "Diya Saadeh", url: SITE_URL }],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
  },
  openGraph: {
    title: "Diya Saadeh | Full-Stack & Cross-Platform Software Developer",
    description:
      "Multi-tenant SaaS systems, Harmony Taskbar for Windows 11, financial analytics terminals, and mobile apps engineered by Diya Saadeh.",
    url: SITE_URL,
    siteName: "Diya Saadeh Portfolio",
    type: "website",
    images: [
      {
        url: "/images/projects/cover-harmony.png",
        width: 1600,
        height: 900,
        alt: "Diya Saadeh — Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diya Saadeh | Full-Stack & Cross-Platform Software Developer",
    description:
      "Multi-tenant SaaS systems, Harmony Taskbar for Windows 11, financial analytics terminals, and mobile apps.",
    images: ["/images/projects/cover-harmony.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&family=Vazirmatn:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#090a0d] text-slate-50 antialiased selection:bg-[#00392C] selection:text-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
