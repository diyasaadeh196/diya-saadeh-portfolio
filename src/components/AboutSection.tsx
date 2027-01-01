"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Cpu,
  GraduationCap,
  Smartphone,
  TerminalSquare,
} from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_AR } from "@/data/translations";

const CAPABILITY_ICONS = [Building2, TerminalSquare, Cpu, Smartphone];

const CAPABILITIES_EN = [
  {
    title: "Multi-Tenant Enterprise Systems",
    description:
      "PostgreSQL FORCE RLS & schema-per-tenant SaaS architectures with RBAC, immutable ledgers, and regional compliance.",
  },
  {
    title: "FinTech & Analytical Software",
    description:
      "Real-time WebSocket market terminals, multi-agent spot trading state machines, DBSCAN S/R clustering, and vectorized backtesting.",
  },
  {
    title: "Native Desktop & Systems",
    description:
      "Hardened Electron installers with Ed25519 white-labeling and GPU-composited Rust + Direct2D Windows 11 shell engineering.",
  },
  {
    title: "Mobile & Offline-First PWAs",
    description:
      "Native Kotlin Android 15 apps with Firebase, Expo companions, and zero-dependency Capacitor PWAs built for real workshops.",
  },
];

export function AboutSection() {
  const { isRtl } = useLanguage();
  const capabilities = isRtl ? UI_AR.about.capabilities : CAPABILITIES_EN;
  const paragraphs = isRtl ? UI_AR.about.paragraphs : PROFILE.aboutParagraphs;

  return (
    <section id="about" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={isRtl ? UI_AR.about.eyebrow : "About Me"}
          titleLead={isRtl ? UI_AR.about.titleLead : "Engineering Useful"}
          titleAccent={isRtl ? UI_AR.about.titleAccent : "Cross-Platform Software"}
          subtitle={
            isRtl
              ? UI_AR.about.subtitle
              : "Grounded in Computer Information Systems and proven across enterprise SaaS, clinical software, fintech analytics, desktop shells, and mobile applications."
          }
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          {/* Bio Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="surface-card rounded-2xl p-7 sm:p-8 lg:col-span-6"
          >
            <div className="mb-5 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#0d6e57]/65 bg-[#00392C]/55 px-3 py-1.5 text-xs font-medium text-[#67d4b7]">
                <GraduationCap className="h-3.5 w-3.5" />
                {isRtl ? UI_AR.about.degreeBadge : "B.Sc. Computer Information Systems"}
              </span>
            </div>

            <div className="space-y-4 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
              {paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </motion.div>

          {/* Capability Grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            {capabilities.map((cap, idx) => {
              const Icon = CAPABILITY_ICONS[idx] ?? Building2;
              return (
                <motion.div
                  key={cap.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="surface-card surface-card-hover flex flex-col rounded-2xl p-6"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-[#0d6e57]/70 bg-[#00392C]/65 text-[#45bfa0]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-white">
                    {cap.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {cap.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
