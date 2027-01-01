"use client";

import React, { useState } from "react";
import { Image as ImageIcon } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_AR } from "@/data/translations";

interface ProjectGalleryClientProps {
  project: ProjectItem;
}

export function ProjectGalleryClient({ project }: ProjectGalleryClientProps) {
  const { isRtl } = useLanguage();
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeMedia = project.gallery[activeIndex] ?? project.coverMedia;

  return (
    <div className="surface-card overflow-hidden rounded-2xl">
      {/* Main Viewport */}
      <div className="relative flex min-h-[260px] w-full items-center justify-center bg-[#07090e] sm:min-h-[380px] lg:min-h-[440px]">
        <div className="relative flex h-full w-full items-center justify-center p-3 sm:p-5">
          <img
            src={activeMedia.src}
            alt={activeMedia.alt}
            className="max-h-[440px] w-auto max-w-full rounded-xl border border-white/10 object-contain shadow-2xl"
          />
        </div>
      </div>

      {/* Caption & Switcher */}
      <div className="border-t border-white/[0.08] bg-[#0c0e14] px-5 py-4">
        <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
          {activeMedia.caption}
        </p>

        {project.gallery.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.gallery.map((item, idx) => (
              <button
                key={item.src}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono text-xs transition-all ${
                  activeIndex === idx
                    ? "border-[#0f755d] bg-[#00392C]/75 text-[#7ee2c6]"
                    : "border-white/10 bg-[#111318] text-slate-400 hover:border-white/25 hover:text-white"
                }`}
              >
                <ImageIcon className="h-3.5 w-3.5" />
                {idx === 0
                  ? isRtl
                    ? UI_AR.projects.galleryOverview
                    : "Overview"
                  : item.kind === "screenshot"
                    ? `${isRtl ? UI_AR.projects.galleryScreen : "Screen"} ${idx}`
                    : `${isRtl ? UI_AR.projects.galleryView : "View"} ${idx + 1}`}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
