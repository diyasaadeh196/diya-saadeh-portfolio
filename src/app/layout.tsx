import type { Metadata } from "next";
import {
  Inter,
  Space_Grotesk,
  JetBrains_Mono,
  Vazirmatn,
} from "next/font/google";
import { LanguageProvider } from "@/components/LanguageProvider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  weight: ["500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

const vazirmatn = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-arabic",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Diya Saadeh | Full-Stack & Cross-Platform Software Developer",
  description:
    "Portfolio of Diya Saadeh — Computer Information Systems graduate and software developer building multi-tenant SaaS systems, desktop shells, financial analytics terminals, and mobile applications.",
  keywords: [
    "Diya Saadeh",
    "Software Developer",
    "Full-Stack Developer",
    "Next.js",
    "TypeScript",
    "React",
    "NestJS",
    "PostgreSQL",
    "Rust",
    "Kotlin",
    "Amman Jordan",
  ],
  authors: [{ name: "Diya Saadeh" }],
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "32x32" },
    ],
  },
  openGraph: {
    title: "Diya Saadeh | Full-Stack & Cross-Platform Software Developer",
    description:
      "Multi-tenant SaaS systems, desktop applications, financial analytics terminals, and mobile apps engineered by Diya Saadeh.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} ${vazirmatn.variable} dark`}
    >
      <body className="min-h-screen bg-[#090a0d] text-slate-50 antialiased selection:bg-[#00392C] selection:text-white">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
