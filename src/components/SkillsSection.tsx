"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Code2,
  Database,
  Layers,
  Layout,
  Network,
  Server,
  Wrench,
} from "lucide-react";
import { SKILL_GROUPS, type SkillGroup } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_AR } from "@/data/translations";

const ICON_MAP: Record<SkillGroup["icon"], React.ComponentType<{ className?: string }>> = {
  code: Code2,
  layout: Layout,
  server: Server,
  database: Database,
  layers: Layers,
  wrench: Wrench,
  network: Network,
};

export function SkillsSection() {
  const { isRtl } = useLanguage();

  return (
    <section id="skills" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={isRtl ? UI_AR.skills.eyebrow : "Technical Capabilities"}
          titleLead={isRtl ? UI_AR.skills.titleLead : "Skills &"}
          titleAccent={isRtl ? UI_AR.skills.titleAccent : "Technologies"}
          subtitle={
            isRtl
              ? UI_AR.skills.subtitle
              : "Core languages, frameworks, databases, and architectural patterns used across my software systems."
          }
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICON_MAP[group.icon];
            const isArchitecture = group.id === "architecture";
            const arGroup = isRtl
              ? UI_AR.skills.groups[group.id as keyof typeof UI_AR.skills.groups]
              : undefined;

            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: idx * 0.04 }}
                className={`surface-card surface-card-hover flex flex-col rounded-2xl p-6 ${
                  isArchitecture ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <div className="mb-5 flex items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#0d6e57]/70 bg-[#00392C]/65 text-[#45bfa0]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {arGroup?.title ?? group.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      {arGroup?.subtitle ?? group.subtitle}
                    </p>
                  </div>
                </div>

                <div
                  className={
                    isArchitecture
                      ? "grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3"
                      : "flex flex-wrap gap-2"
                  }
                >
                  {group.skills.map((skill) =>
                    isArchitecture ? (
                      <div
                        key={skill.name}
                        className="rounded-xl border border-white/[0.07] bg-[#0a0c10] px-3.5 py-2.5"
                      >
                        <div className="text-sm font-medium text-slate-100" dir="ltr">
                          {skill.name}
                        </div>
                        {skill.context && (
                          <div className="mt-0.5 text-xs text-slate-400">
                            {isRtl
                              ? (UI_AR.skills.archContexts[skill.name] ?? skill.context)
                              : skill.context}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div
                        key={skill.name}
                        title={skill.context}
                        dir="ltr"
                        className="group/pill rounded-lg border border-white/[0.08] bg-[#0a0c10] px-3 py-1.5 transition-colors hover:border-[#0f755d] hover:bg-[#00392C]/35"
                      >
                        <span className="font-mono text-xs font-medium text-slate-200 group-hover/pill:text-[#7ee2c6]">
                          {skill.name}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
