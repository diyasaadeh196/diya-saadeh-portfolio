"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Layers, Sparkles } from "lucide-react";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCategory,
} from "@/data/projects";
import { SectionHeader } from "@/components/SectionHeader";
import { ProjectCoverVisual } from "@/components/ProjectVisual";
import { useLanguage } from "@/components/LanguageProvider";
import { CATEGORY_LABELS_AR, PROJECTS_AR, UI_AR } from "@/data/translations";

export function ProjectsSection() {
  const { isRtl } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return PROJECTS;
    return PROJECTS.filter(
      (p) =>
        p.category === selectedCategory ||
        p.secondaryCategories?.includes(selectedCategory)
    );
  }, [selectedCategory]);

  const flagshipProjects = useMemo(
    () => filteredProjects.filter((p) => p.tier === "flagship"),
    [filteredProjects]
  );
  const additionalProjects = useMemo(
    () => filteredProjects.filter((p) => p.tier === "featured"),
    [filteredProjects]
  );

  return (
    <section id="projects" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={isRtl ? UI_AR.projects.eyebrow : "Featured Work"}
          titleLead={isRtl ? UI_AR.projects.titleLead : "Selected"}
          titleAccent={isRtl ? UI_AR.projects.titleAccent : "Software Systems"}
          subtitle={
            isRtl
              ? UI_AR.projects.subtitle
              : "Full-stack, desktop, fintech, and mobile systems built with clean architecture and real-world utility."
          }
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-12 flex flex-wrap items-center justify-center gap-2.5"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  active
                    ? "border border-[#0f755d]/80 bg-[#00392C] font-semibold text-white shadow-[0_0_24px_rgba(0,57,44,0.75)]"
                    : "border border-white/10 bg-[#111318] text-slate-300 hover:border-[#0f755d] hover:text-white"
                }`}
              >
                {isRtl ? CATEGORY_LABELS_AR[category] : category}
              </button>
            );
          })}
        </div>

        {/* Tier 1: Flagship Systems */}
        {flagshipProjects.length > 0 && (
          <div className="mb-14">
            <div className="mb-6 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-slate-300 uppercase">
              <Sparkles className="h-4 w-4 text-[#2ea384]" />
              <span>{isRtl ? UI_AR.projects.flagshipHeading : "Flagship Systems"}</span>
            </div>

            <div className="grid grid-cols-1 gap-7 lg:grid-cols-2">
              {flagshipProjects.map((project, idx) => {
                const ar = isRtl ? PROJECTS_AR[project.slug] : undefined;
                const name = ar?.name ?? project.name;
                const tagline = ar?.tagline ?? project.tagline;
                const shortDesc = ar?.shortDescription ?? project.shortDescription;
                const metrics = ar?.metrics ?? project.metrics;
                const features = ar?.mainFeatures ?? project.mainFeatures;
                const catLabel = isRtl ? CATEGORY_LABELS_AR[project.category] : project.category;

                return (
                  <motion.article
                    key={project.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.45, delay: idx * 0.05 }}
                    className="surface-card surface-card-hover group flex flex-col overflow-hidden rounded-2xl"
                  >
                    {/* Visual Header */}
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07]"
                      aria-label={name}
                    >
                      <ProjectCoverVisual project={project} className="h-full w-full" />
                      <div className="absolute top-3 start-3.5 z-20 flex items-center gap-2">
                        <span className="rounded-full border border-[#0f755d]/80 bg-[#00392C]/90 px-3 py-1 font-mono text-[11px] font-semibold text-[#7ee2c6] backdrop-blur-md">
                          {catLabel}
                        </span>
                      </div>
                    </Link>

                    {/* Body */}
                    <div className="flex flex-1 flex-col p-6 sm:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-[#45bfa0] sm:text-2xl">
                            <Link href={`/projects/${project.slug}`}>{name}</Link>
                          </h3>
                          <p className="mt-1 text-xs font-medium text-slate-400 sm:text-sm">
                            {tagline}
                          </p>
                        </div>
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-slate-300">
                        {shortDesc}
                      </p>

                      {/* Key Metrics Strip */}
                      <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                        {metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="rounded-xl border border-white/[0.06] bg-[#0a0c10] px-3 py-2"
                          >
                            <div className="font-mono-num text-xs font-semibold text-white">
                              {metric.value}
                            </div>
                            <div className="mt-0.5 text-[10px] text-slate-500">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Top 2 Features */}
                      <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-4">
                        {features.slice(0, 2).map((feat, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2 text-xs leading-relaxed text-slate-400"
                          >
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2ea384]" />
                            <span className="line-clamp-2">{feat}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Tech Pills */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            dir="ltr"
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.techStack.length > 6 && (
                          <span className="rounded-full border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-slate-500">
                            +{project.techStack.length - 6}{" "}
                            {isRtl ? UI_AR.projects.moreTech : "more"}
                          </span>
                        )}
                      </div>

                      {/* Action Row */}
                      <div className="mt-auto pt-6">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0f755d]/75 bg-[#00392C]/45 px-4 py-2.5 text-sm font-semibold text-[#7ee2c6] transition-all duration-200 hover:border-[#1c997a] hover:bg-[#00392C] hover:text-white"
                        >
                          {isRtl
                            ? UI_AR.projects.viewArchDetails
                            : "View Architecture & Details"}
                          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}

        {/* Tier 2: Additional Projects */}
        {additionalProjects.length > 0 && (
          <div>
            <div className="mb-6 flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-slate-300 uppercase">
              <Layers className="h-4 w-4 text-[#2ea384]" />
              <span>{isRtl ? UI_AR.projects.moreHeading : "More Projects"}</span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {additionalProjects.map((project, idx) => {
                const ar = isRtl ? PROJECTS_AR[project.slug] : undefined;
                const name = ar?.name ?? project.name;
                const tagline = ar?.tagline ?? project.tagline;
                const shortDesc = ar?.shortDescription ?? project.shortDescription;
                const metrics = ar?.metrics ?? project.metrics;
                const catLabel = isRtl ? CATEGORY_LABELS_AR[project.category] : project.category;

                return (
                  <motion.article
                    key={project.slug}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className="surface-card surface-card-hover group flex flex-col overflow-hidden rounded-2xl"
                  >
                    <Link
                      href={`/projects/${project.slug}`}
                      className="relative block aspect-[16/9] w-full overflow-hidden border-b border-white/[0.07]"
                      aria-label={name}
                    >
                      <ProjectCoverVisual project={project} className="h-full w-full" />
                      <div className="absolute top-3 start-3 z-20">
                        <span className="rounded-full border border-white/15 bg-[#090a0d]/90 px-2.5 py-1 font-mono text-[10px] font-semibold text-slate-200 backdrop-blur-md">
                          {catLabel}
                        </span>
                      </div>
                    </Link>

                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="font-display text-lg font-bold text-white transition-colors group-hover:text-[#45bfa0]">
                        <Link href={`/projects/${project.slug}`}>{name}</Link>
                      </h3>
                      <p className="mt-1 text-xs text-slate-400">{tagline}</p>

                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-slate-300">
                        {shortDesc}
                      </p>

                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 5).map((tech) => (
                          <span
                            key={tech}
                            dir="ltr"
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-auto flex items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
                        <span className="truncate font-mono text-[11px] text-slate-500">
                          {metrics[0]?.value} · {metrics[1]?.value}
                        </span>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#45bfa0] transition-colors hover:text-white"
                        >
                          {isRtl ? UI_AR.projects.viewDetails : "View Details"}
                          <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
