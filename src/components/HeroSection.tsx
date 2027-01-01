"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_AR } from "@/data/translations";

export function HeroSection() {
  const { isRtl } = useLanguage();

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 lg:pt-32 lg:pb-24"
    >
      {/* Subtle architectural grid & deep forest emerald ambient glows */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 -left-32 h-[440px] w-[440px] rounded-full bg-[#00392C]/45 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-10 h-[400px] w-[400px] rounded-full bg-[#00392C]/40 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Intro & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Availability Pill */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#0d6e57]/45 bg-[#00392C]/35 px-4 py-1.5 text-sm text-slate-200 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#2ea384] opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#2ea384]" />
            </span>
            <span>{isRtl ? UI_AR.hero.availability : PROFILE.availability}</span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[62px] lg:leading-[1.1]">
            {isRtl ? UI_AR.hero.greeting : "Hi, I'm"}{" "}
            <span className="text-gradient-accent">
              {isRtl ? UI_AR.hero.name : PROFILE.name}
            </span>
          </h1>

          <h2 className="mt-4 font-display text-xl font-medium text-slate-200 sm:text-2xl lg:text-[28px]">
            {isRtl ? UI_AR.hero.role : PROFILE.role}
          </h2>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
            {isRtl ? UI_AR.hero.tagline : PROFILE.tagline}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#0f755d]/75 bg-[#00392C] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:border-[#1c997a] hover:bg-[#004d3b] hover:shadow-[0_0_28px_rgba(0,57,44,0.85)]"
            >
              {isRtl ? UI_AR.hero.ctaProjects : "View My Projects"}
              <ArrowRight className="h-4 w-4 rtl:rotate-180" />
            </a>
            <a
              href={PROFILE.resumePath}
              download="Diya_Saadeh_Resume.pdf"
              className="inline-flex items-center gap-2.5 rounded-xl border border-[#0d6e57]/65 bg-[#00392C]/25 px-6 py-3.5 text-sm font-semibold text-[#5fd1b2] transition-all duration-200 hover:border-[#2ea384] hover:bg-[#00392C]/60 hover:text-white"
            >
              <Download className="h-4 w-4" />
              {isRtl ? UI_AR.hero.ctaResume : "Download Resume"}
            </a>
          </div>

          {/* Verified Social & Location Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111318] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#0f755d] hover:text-white"
            >
              <Github className="h-4 w-4 text-[#2ea384]" />
              GitHub
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111318] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#0f755d] hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-[#2ea384]" />
              {isRtl ? UI_AR.hero.linkedin : "LinkedIn"}
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send Email to Diya Saadeh"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111318] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#0f755d] hover:text-white"
            >
              <Mail className="h-4 w-4 text-[#2ea384]" />
              <span dir="ltr">{PROFILE.email}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-slate-400" />
              {isRtl ? UI_AR.hero.location : PROFILE.location}
            </span>
          </div>

          {/* Core Stack Chips */}
          <div className="mt-9 border-t border-white/[0.08] pt-6">
            <p className="mb-3 font-mono text-[11px] font-medium tracking-[0.14em] text-slate-500 uppercase">
              {isRtl ? UI_AR.hero.coreStack : "Core Engineering Stack"}
            </p>
            <div className="flex flex-wrap gap-2">
              {PROFILE.coreTechChips.map((chip) => (
                <span
                  key={chip}
                  dir="ltr"
                  className="rounded-lg border border-white/[0.08] bg-[#111318] px-3 py-1.5 font-mono text-xs text-slate-300 transition-colors hover:border-[#0f755d] hover:bg-[#00392C]/40 hover:text-[#7ee2c6]"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Portrait Terminal Frame with Deep Forest Emerald (#00392C) Glow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm lg:col-span-5 lg:max-w-[420px]"
        >
          {/* Ambient deep emerald outer aura */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-5 rounded-[30px] opacity-95 blur-3xl"
            style={{
              background:
                "radial-gradient(circle at 75% 82%, rgba(0, 96, 74, 0.58), rgba(0, 57, 44, 0.38) 44%, transparent 74%), radial-gradient(circle at 20% 85%, rgba(0, 57, 44, 0.45), transparent 62%)",
            }}
          />

          <div className="relative overflow-hidden rounded-[22px] border border-[#0d6e57]/45 bg-[#0d1016] p-3 shadow-[0_24px_70px_rgba(0,0,0,0.75),0_0_52px_rgba(0,57,44,0.55)]">
            {/* Developer Terminal Top Bar */}
            <div
              dir="ltr"
              className="mb-3 flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0b0d12] px-3.5 py-2"
            >
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-500/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/75" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#2ea384]/90" />
              </div>
              <span className="font-mono text-[11px] text-slate-400">
                diya.saadeh — systems.profile
              </span>
              <Terminal className="h-3.5 w-3.5 text-[#2ea384]" />
            </div>

            <div className="relative aspect-[4/4.85] w-full overflow-hidden rounded-xl bg-[#0d1017] ring-1 ring-inset ring-white/12">
              <img
                src={PROFILE.portraitPath}
                alt={isRtl ? "ضياء سعادة — مطور برمجيات" : "Diya Saadeh — Software Developer"}
                className="h-full w-full object-cover object-top"
              />

              {/* Subtle lower-half deep forest emerald color grading */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 mix-blend-color"
                style={{
                  background:
                    "linear-gradient(to top, rgba(0, 57, 44, 0.95) 0%, rgba(0, 77, 59, 0.50) 38%, transparent 64%)",
                }}
              />

              {/* Primary bottom #00392C atmospheric fade */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(12deg, rgba(0, 57, 44, 0.96) 0%, rgba(0, 74, 57, 0.72) 25%, rgba(0, 57, 44, 0.24) 48%, transparent 70%)",
                }}
              />

              {/* Deep emerald bottom-right corner bloom */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(circle at 92% 96%, rgba(8, 112, 87, 0.92) 0%, rgba(0, 72, 55, 0.74) 30%, rgba(0, 57, 44, 0.26) 56%, transparent 76%)",
                }}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
