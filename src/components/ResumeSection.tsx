"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Download, Eye, FileText, ChevronDown, ChevronUp } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeader } from "@/components/SectionHeader";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_AR } from "@/data/translations";

export function ResumeSection() {
  const { isRtl } = useLanguage();
  const [showPreview, setShowPreview] = useState(false);

  return (
    <section id="resume" className="relative scroll-mt-20 py-20 lg:py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={isRtl ? UI_AR.resume.eyebrow : "Curriculum Vitae"}
          titleLead={isRtl ? UI_AR.resume.titleLead : "My"}
          titleAccent={isRtl ? UI_AR.resume.titleAccent : "Resume"}
          subtitle={
            isRtl
              ? UI_AR.resume.subtitle
              : "Download or inspect my PDF resume directly—summarizing education, full-stack experience, technical stack, and certifications."
          }
        />

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.45 }}
          className="surface-card overflow-hidden rounded-2xl p-6 sm:p-8"
        >
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-[#0d6e57]/75 bg-[#00392C]/70 text-[#67d4b7]">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  {isRtl ? UI_AR.resume.cardTitle : "Diya Saadeh — Resume (PDF)"}
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  {isRtl
                    ? UI_AR.resume.cardSubtitle
                    : "B.Sc. Computer Information Systems · Full-Stack Developer · Amman, Jordan"}
                </p>
              </div>
            </div>

            <div className="flex w-full shrink-0 flex-wrap items-center gap-3 md:w-auto md:flex-nowrap">
              <a
                href={PROFILE.resumePath}
                download="Diya_Saadeh_Resume.pdf"
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#0f755d]/75 bg-[#00392C] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#1c997a] hover:bg-[#004d3b] hover:shadow-[0_0_24px_rgba(0,57,44,0.85)] md:flex-initial"
              >
                <Download className="h-4 w-4" />
                {isRtl ? UI_AR.resume.downloadBtn : "Download Resume"}
              </a>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:border-[#0f755d] hover:bg-[#00392C]/40 hover:text-[#7ee2c6] md:flex-initial"
              >
                <Eye className="h-4 w-4" />
                {isRtl ? UI_AR.resume.viewBtn : "View Resume"}
              </a>
            </div>
          </div>

          {/* Toggle Embedded PDF Preview */}
          <div className="mt-6 border-t border-white/[0.08] pt-5">
            <button
              type="button"
              onClick={() => setShowPreview((prev) => !prev)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#45bfa0] transition-colors hover:text-white"
            >
              {showPreview ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  {isRtl ? UI_AR.resume.hidePreview : "Hide Inline PDF Preview"}
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  {isRtl ? UI_AR.resume.showPreview : "Preview Resume Inline"}
                </>
              )}
            </button>

            {showPreview && (
              <div className="mt-4 overflow-hidden rounded-xl border border-white/10 bg-[#0b0d12]">
                <iframe
                  src={`${PROFILE.resumePath}#view=FitH`}
                  title="Diya Saadeh Resume PDF Preview"
                  className="h-[680px] w-full bg-white"
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
