"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Download, Languages } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_AR } from "@/data/translations";

const NAV_ITEMS = [
  { id: "home", en: "Home", ar: UI_AR.nav.home },
  { id: "about", en: "About", ar: UI_AR.nav.about },
  { id: "projects", en: "Projects", ar: UI_AR.nav.projects },
  { id: "skills", en: "Skills", ar: UI_AR.nav.skills },
  { id: "experience", en: "Experience", ar: UI_AR.nav.experience },
  { id: "resume", en: "Resume", ar: UI_AR.nav.resume },
  { id: "contact", en: "Contact", ar: UI_AR.nav.contact },
];

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { lang, isRtl, toggleLang } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>(isHome ? "home" : "projects");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) {
      setActiveSection("projects");
      return;
    }

    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-22% 0px -58% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

  const getHref = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-[#090a0d]/85 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl"
          : "border-b border-white/[0.06] bg-[#090a0d]/70 backdrop-blur-lg"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href={isHome ? "#home" : "/"}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={isRtl ? "ضياء سعادة — الرئيسية" : "Diya Saadeh Home"}
        >
          <span className="bg-gradient-accent flex h-9 w-9 items-center justify-center rounded-lg border border-[#0f755d]/60 font-display text-sm font-bold tracking-tight text-white shadow-[0_0_20px_rgba(0,57,44,0.7)] transition-transform duration-200 group-hover:scale-105">
            {PROFILE.initials}
          </span>
          <div className="flex flex-col leading-tight">
            <span className="font-display text-base font-semibold tracking-tight text-white">
              {isRtl ? UI_AR.brandName : PROFILE.name}
            </span>
            <span className="hidden font-mono text-[10px] tracking-wider text-slate-400 sm:block">
              {isRtl ? UI_AR.brandRoleSub : "SOFTWARE DEVELOPER"}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={getHref(item.id)}
                onClick={() => setActiveSection(item.id)}
                className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#45bfa0]"
                    : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                }`}
              >
                {lang === "ar" ? item.ar : item.en}
                {isActive && (
                  <span className="bg-gradient-accent absolute right-3 bottom-0.5 left-3 h-[2px] rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls (Desktop) */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={isRtl ? UI_AR.nav.switchAria : "Translate website to Arabic"}
            className="inline-flex items-center gap-2 rounded-lg border border-[#0f755d]/65 bg-[#00392C]/40 px-3.5 py-2 text-sm font-medium text-[#7ee2c6] transition-all duration-200 hover:border-[#2ea384] hover:bg-[#00392C] hover:text-white"
          >
            <Languages className="h-4 w-4" />
            <span>{isRtl ? "English" : "العربية"}</span>
          </button>

          <a
            href={PROFILE.resumePath}
            download="Diya_Saadeh_Resume.pdf"
            className="inline-flex items-center gap-2 rounded-lg border border-[#0f755d]/75 bg-[#00392C] px-4 py-2 text-sm font-semibold text-white transition-all duration-200 hover:border-[#1c997a] hover:bg-[#004d3b] hover:shadow-[0_0_24px_rgba(0,57,44,0.85)]"
          >
            <Download className="h-4 w-4" />
            {isRtl ? UI_AR.nav.resumeBtn : "Resume"}
          </a>
        </div>

        {/* Mobile Controls (Translate + Hamburger) */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={isRtl ? UI_AR.nav.switchAria : "Translate website to Arabic"}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#0f755d]/65 bg-[#00392C]/45 px-3 text-xs font-semibold text-[#7ee2c6] transition-colors hover:border-[#2ea384] hover:bg-[#00392C] hover:text-white"
          >
            <Languages className="h-4 w-4" />
            <span>{isRtl ? "EN" : "العربية"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-200 transition-colors hover:border-[#0f755d] hover:text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0b0d12]/98 px-4 pt-3 pb-5 backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={getHref(item.id)}
                  onClick={() => {
                    setActiveSection(item.id);
                    setMobileOpen(false);
                  }}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "border border-[#0f755d]/70 bg-[#00392C]/65 text-[#67d4b7]"
                      : "text-slate-300 hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{lang === "ar" ? item.ar : item.en}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#2ea384]" />}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 border-t border-white/10 pt-4">
            <a
              href={PROFILE.resumePath}
              download="Diya_Saadeh_Resume.pdf"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#0f755d]/75 bg-[#00392C] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#004d3b]"
            >
              <Download className="h-4 w-4" />
              {isRtl ? UI_AR.nav.downloadResume : "Download Resume"}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
