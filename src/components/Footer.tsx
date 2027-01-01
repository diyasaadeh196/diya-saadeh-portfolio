"use client";

import React from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, Phone, Download } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_AR } from "@/data/translations";

const QUICK_LINKS = [
  { en: "Home", ar: UI_AR.nav.home, href: "/#home" },
  { en: "About", ar: UI_AR.nav.about, href: "/#about" },
  { en: "Projects", ar: UI_AR.nav.projects, href: "/#projects" },
  { en: "Skills", ar: UI_AR.nav.skills, href: "/#skills" },
  { en: "Experience", ar: UI_AR.nav.experience, href: "/#experience" },
  { en: "Resume", ar: UI_AR.nav.resume, href: "/#resume" },
  { en: "Contact", ar: UI_AR.nav.contact, href: "/#contact" },
];

export function Footer() {
  const { isRtl } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] bg-[#050608]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="bg-gradient-accent flex h-9 w-9 items-center justify-center rounded-lg border border-[#0f755d]/60 font-display text-sm font-bold text-white">
                {PROFILE.initials}
              </span>
              <span className="font-display text-lg font-bold text-white">
                {isRtl ? UI_AR.brandName : PROFILE.name}
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              {isRtl
                ? UI_AR.footer.tagline
                : `Full-stack, desktop, financial analytics, and mobile software developer based in ${PROFILE.location}.`}
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-slate-300 uppercase">
              {isRtl ? UI_AR.footer.navHeading : "Navigation"}
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-y-2 text-sm text-slate-400">
              {QUICK_LINKS.map((link) => (
                <li key={link.en}>
                  <Link
                    href={link.href}
                    className="transition-colors hover:text-[#45bfa0]"
                  >
                    {isRtl ? link.ar : link.en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Links */}
          <div>
            <h3 className="font-mono text-xs font-semibold tracking-[0.14em] text-slate-300 uppercase">
              {isRtl ? UI_AR.footer.directHeading : "Direct Contact"}
            </h3>
            <div className="mt-4 flex flex-col gap-2.5 text-sm text-slate-400">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#45bfa0]"
              >
                <Mail className="h-4 w-4 text-[#2ea384]" />
                <span dir="ltr">{PROFILE.email}</span>
              </a>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#45bfa0]"
              >
                <Github className="h-4 w-4 text-[#2ea384]" />
                <span dir="ltr">{PROFILE.githubHandle}</span>
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-[#45bfa0]"
              >
                <Linkedin className="h-4 w-4 text-[#2ea384]" />
                <span dir="ltr">{PROFILE.linkedinHandle}</span>
              </a>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-[#45bfa0]"
              >
                <Phone className="h-4 w-4 text-slate-400" />
                <span dir="ltr">{PROFILE.phone}</span>
              </a>
              <a
                href={PROFILE.resumePath}
                download="Diya_Saadeh_Resume.pdf"
                className="mt-1 inline-flex items-center gap-2 text-[#45bfa0] transition-colors hover:text-white"
              >
                <Download className="h-4 w-4" />
                {isRtl ? UI_AR.footer.downloadPdf : "Download PDF Resume"}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/[0.07] pt-6 text-xs text-slate-500 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {isRtl ? UI_AR.brandName : PROFILE.name}.{" "}
            {isRtl ? UI_AR.footer.rights : "All rights reserved."}
          </p>
          <p className="font-mono">
            {isRtl
              ? UI_AR.footer.builtWith
              : "Built with Next.js · TypeScript · Tailwind CSS"}
          </p>
        </div>
      </div>
    </footer>
  );
}
