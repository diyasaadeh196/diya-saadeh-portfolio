"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, MapPin, Calendar } from "lucide-react";
import { CERTIFICATIONS, PROFILE, TIMELINE } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_AR } from "@/data/translations";

export function ExperienceSection() {
  const { isRtl } = useLanguage();
  const languages = isRtl ? UI_AR.experience.languages : PROFILE.languages;

  return (
    <section id="experience" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={isRtl ? UI_AR.experience.eyebrow : "Background"}
          titleLead={isRtl ? UI_AR.experience.titleLead : "Experience &"}
          titleAccent={isRtl ? UI_AR.experience.titleAccent : "Education"}
          subtitle={
            isRtl
              ? UI_AR.experience.subtitle
              : "Professional experience, academic foundation, and technical certifications."
          }
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Timeline */}
          <div className="lg:col-span-7">
            <div className="relative space-y-6 before:absolute before:top-3 before:bottom-3 before:start-5 before:w-px before:bg-gradient-to-b before:from-[#0f755d] before:via-white/10 before:to-transparent">
              {TIMELINE.map((entry, idx) => {
                const isExp = entry.type === "experience";
                const arEntry = isRtl ? UI_AR.experience.timeline[entry.id] : undefined;
                const title = arEntry?.title ?? entry.title;
                const organization = arEntry?.organization ?? entry.organization;
                const location = arEntry?.location ?? entry.location;
                const period = arEntry?.period ?? entry.period;
                const badge = arEntry?.badge ?? entry.badge;
                const highlights = arEntry?.highlights ?? entry.highlights;

                return (
                  <motion.div
                    key={entry.id}
                    initial={{ opacity: 0, x: isRtl ? 12 : -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="relative ps-14"
                  >
                    {/* Node */}
                    <div
                      className={`absolute top-5 start-0 flex h-10 w-10 items-center justify-center rounded-xl border ${
                        isExp
                          ? "border-[#0f755d]/80 bg-[#00392C]/80 text-[#67d4b7]"
                          : "border-[#0d6e57]/60 bg-[#00392C]/50 text-[#45bfa0]"
                      }`}
                    >
                      {isExp ? (
                        <Briefcase className="h-4 w-4" />
                      ) : (
                        <GraduationCap className="h-4 w-4" />
                      )}
                    </div>

                    <div className="surface-card surface-card-hover rounded-2xl p-6">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <span className="font-mono text-[11px] font-semibold tracking-wider text-[#2ea384] uppercase">
                            {isExp
                              ? isRtl
                                ? UI_AR.experience.expLabel
                                : "Professional Experience"
                              : isRtl
                                ? UI_AR.experience.eduLabel
                                : "Education"}
                          </span>
                          <h3 className="mt-1 font-display text-lg font-bold text-white sm:text-xl">
                            {title}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-slate-300">
                            {organization}
                          </p>
                        </div>
                        {badge && (
                          <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-slate-300">
                            {badge}
                          </span>
                        )}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-slate-500" />
                          {period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-slate-500" />
                          {location}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-slate-300">
                        {highlights.map((item, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2ea384]" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Certifications & Languages */}
          <div className="space-y-6 lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45 }}
              className="surface-card rounded-2xl p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#0d6e57]/70 bg-[#00392C]/65 text-[#45bfa0]">
                  <Award className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {isRtl ? UI_AR.experience.certsHeading : "Certifications & Courses"}
                  </h3>
                </div>
              </div>

              <div className="space-y-2.5">
                {CERTIFICATIONS.map((cert) => (
                  <div
                    key={cert.title}
                    className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.06] bg-[#0a0c10] px-4 py-3"
                  >
                    <div dir="ltr" className="text-start">
                      <div className="text-sm font-medium text-slate-100">
                        {cert.title}
                      </div>
                      {cert.issuer && (
                        <div className="text-xs text-slate-400">{cert.issuer}</div>
                      )}
                    </div>
                    {cert.date && (
                      <span className="shrink-0 rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-slate-400">
                        {cert.date}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="surface-card rounded-2xl p-6"
            >
              <h3 className="font-display text-base font-semibold text-white">
                {isRtl ? UI_AR.experience.languagesHeading : "Languages"}
              </h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="rounded-xl border border-white/[0.07] bg-[#0a0c10] p-3.5"
                  >
                    <div className="text-sm font-semibold text-white">{lang.name}</div>
                    <div className="mt-0.5 font-mono text-xs text-[#45bfa0]">
                      {lang.level}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
