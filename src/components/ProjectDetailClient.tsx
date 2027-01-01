"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  GitBranch,
  Layers,
  ShieldAlert,
  Wrench,
} from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { ProjectGalleryClient } from "@/components/ProjectGalleryClient";
import { useLanguage } from "@/components/LanguageProvider";
import { CATEGORY_LABELS_AR, PROJECTS_AR, UI_AR } from "@/data/translations";

interface ProjectDetailClientProps {
  project: ProjectItem;
  prevProject: ProjectItem;
  nextProject: ProjectItem;
}

export function ProjectDetailClient({
  project,
  prevProject,
  nextProject,
}: ProjectDetailClientProps) {
  const { isRtl } = useLanguage();
  const ar = isRtl ? PROJECTS_AR[project.slug] : undefined;
  const prevAr = isRtl ? PROJECTS_AR[prevProject.slug] : undefined;
  const nextAr = isRtl ? PROJECTS_AR[nextProject.slug] : undefined;

  const name = ar?.name ?? project.name;
  const tagline = ar?.tagline ?? project.tagline;
  const status = ar?.status ?? project.status;
  const category = isRtl ? CATEGORY_LABELS_AR[project.category] : project.category;
  const metrics = ar?.metrics ?? project.metrics;
  const overview = ar?.overview ?? project.overview;
  const problemSolved = ar?.problemSolved ?? project.problemSolved;
  const mainFeatures = ar?.mainFeatures ?? project.mainFeatures;
  const architectureSummary = ar?.architectureSummary ?? project.architectureSummary;
  const technicalDecisions = ar?.technicalDecisions ?? project.technicalDecisions;
  const challengesAndDetails = ar?.challengesAndDetails ?? project.challengesAndDetails;
  const platforms = ar?.platforms ?? project.platforms;

  return (
    <main className="pt-24 pb-20 lg:pt-28 lg:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#111318] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-[#0f755d] hover:text-[#67d4b7]"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          {isRtl ? UI_AR.projects.backToProjects : "Back to All Projects"}
        </Link>

        {/* Header Block */}
        <div className="mt-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-[#0f755d]/75 bg-[#00392C]/70 px-3 py-1 font-mono text-xs font-semibold text-[#7ee2c6]">
                {category}
              </span>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                {status}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              {name}
            </h1>
            <p className="mt-3 text-base text-slate-300 sm:text-lg">{tagline}</p>
          </div>

          {/* Verified External Links */}
          {(project.liveDemoUrl || project.sourceCodeUrl) && (
            <div className="flex flex-wrap gap-3">
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#0f755d]/75 bg-[#00392C] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#004d3b]"
                >
                  {project.liveDemoUrl.includes("/releases") ? (
                    <>
                      <Download className="h-4 w-4" />
                      {isRtl ? "تحميل التطبيق" : "Download App"}
                    </>
                  ) : (
                    <>
                      {isRtl ? UI_AR.projects.liveDemo : "Live Demo"}
                      <ExternalLink className="h-4 w-4" />
                    </>
                  )}
                </a>
              )}
              {project.sourceCodeUrl && (
                <a
                  href={project.sourceCodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:border-[#0f755d] hover:text-[#67d4b7]"
                >
                  <GitBranch className="h-4 w-4" />
                  {isRtl ? UI_AR.projects.sourceCode : "Source Code"}
                </a>
              )}
            </div>
          )}
        </div>

        {/* Metrics Row */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.label} className="surface-card rounded-xl px-4 py-3.5">
              <div className="font-mono-num text-base font-bold text-[#45bfa0] sm:text-lg">
                {m.value}
              </div>
              <div className="mt-0.5 text-xs text-slate-400">{m.label}</div>
            </div>
          ))}
        </div>

        {/* Interactive Media Gallery */}
        <div className="mt-8">
          <ProjectGalleryClient project={project} />
        </div>

        {/* Main Case Study Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Engineering Narrative */}
          <div className="space-y-8 lg:col-span-8">
            <section className="surface-card rounded-2xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-bold text-white">
                {isRtl ? UI_AR.projects.overviewHeading : "Project Overview"}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {overview}
              </p>

              <div className="mt-6 rounded-xl border border-[#0d6e57]/70 bg-[#00392C]/35 p-5">
                <h3 className="font-mono text-xs font-semibold tracking-wider text-[#67d4b7] uppercase">
                  {isRtl ? UI_AR.projects.problemHeading : "Problem It Solves"}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">
                  {problemSolved}
                </p>
              </div>
            </section>

            {/* Implemented Features */}
            <section className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-5 w-5 text-[#2ea384]" />
                <h2 className="font-display text-xl font-bold text-white">
                  {isRtl ? UI_AR.projects.featuresHeading : "Implemented Features"}
                </h2>
              </div>
              <ul className="mt-5 space-y-3.5">
                {mainFeatures.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2ea384]" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Architecture Overview */}
            <section className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Layers className="h-5 w-5 text-[#2ea384]" />
                <h2 className="font-display text-xl font-bold text-white">
                  {isRtl ? UI_AR.projects.architectureHeading : "Architecture Overview"}
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                {architectureSummary}
              </p>

              <div className="mt-6 space-y-3" dir="ltr">
                {project.architectureLayers.map((layer, idx) => (
                  <div
                    key={layer.layer}
                    className="rounded-xl border border-white/[0.08] bg-[#0a0c10] p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-semibold text-white">
                        <span className="mr-2 font-mono text-xs text-[#45bfa0]">
                          0{idx + 1}
                        </span>
                        {layer.layer}
                      </span>
                      <span className="font-mono text-[11px] text-[#45bfa0]">
                        {layer.components}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {layer.details}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Key Technical Decisions */}
            <section className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <Cpu className="h-5 w-5 text-[#2ea384]" />
                <h2 className="font-display text-xl font-bold text-white">
                  {isRtl ? UI_AR.projects.decisionsHeading : "Key Technical Decisions"}
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {technicalDecisions.map((item, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-white/[0.06] bg-[#0a0c10] px-4 py-3 text-sm leading-relaxed text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Challenges & Implementation Details */}
            <section className="surface-card rounded-2xl p-6 sm:p-8">
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="h-5 w-5 text-amber-400" />
                <h2 className="font-display text-xl font-bold text-white">
                  {isRtl
                    ? UI_AR.projects.challengesHeading
                    : "Challenges & Implementation Details"}
                </h2>
              </div>
              <ul className="mt-5 space-y-3">
                {challengesAndDetails.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-relaxed text-slate-300"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Sticky Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <div className="surface-card sticky top-24 space-y-6 rounded-2xl p-6">
              <div>
                <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  {isRtl ? UI_AR.projects.targetPlatforms : "Target Platforms"}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-lg border border-white/10 bg-[#0a0c10] px-3 py-1.5 text-xs font-medium text-slate-200"
                    >
                      {platform}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <div className="flex items-center gap-2">
                  <Wrench className="h-4 w-4 text-[#2ea384]" />
                  <h3 className="font-mono text-xs font-semibold tracking-wider text-slate-400 uppercase">
                    {isRtl ? UI_AR.projects.techUsed : "Technologies Used"}
                  </h3>
                </div>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      dir="ltr"
                      className="rounded-full border border-[#0d6e57]/70 bg-[#00392C]/55 px-3 py-1 font-mono text-xs text-[#7ee2c6]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-5">
                <Link
                  href="/#contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0f755d]/75 bg-[#00392C] px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#004d3b]"
                >
                  {isRtl ? UI_AR.projects.discussProject : "Discuss This Project"}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        <nav
          aria-label="Project navigation"
          className="mt-14 grid grid-cols-1 gap-4 border-t border-white/[0.08] pt-8 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="surface-card surface-card-hover group flex flex-col rounded-2xl p-5"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
              {isRtl ? UI_AR.projects.prevProject : "Previous Project"}
            </span>
            <span className="mt-1.5 font-display text-lg font-bold text-white transition-colors group-hover:text-[#45bfa0]">
              {prevAr?.name ?? prevProject.name}
            </span>
            <span className="mt-0.5 text-xs text-slate-400">
              {isRtl ? CATEGORY_LABELS_AR[prevProject.category] : prevProject.category}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="surface-card surface-card-hover group flex flex-col items-end rounded-2xl p-5 text-end"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
              {isRtl ? UI_AR.projects.nextProject : "Next Project"}
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </span>
            <span className="mt-1.5 font-display text-lg font-bold text-white transition-colors group-hover:text-[#45bfa0]">
              {nextAr?.name ?? nextProject.name}
            </span>
            <span className="mt-0.5 text-xs text-slate-400">
              {isRtl ? CATEGORY_LABELS_AR[nextProject.category] : nextProject.category}
            </span>
          </Link>
        </nav>
      </div>
    </main>
  );
}
