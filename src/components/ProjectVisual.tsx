"use client";

import React from "react";
import type { ProjectItem } from "@/data/projects";

interface ProjectCoverVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectCoverVisual({ project, className = "" }: ProjectCoverVisualProps) {
  return (
    <div className={`relative overflow-hidden bg-[#07090e] ${className}`}>
      <img
        src={project.coverMedia.src}
        alt={project.coverMedia.alt}
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0f1219]/80 to-transparent" />
    </div>
  );
}
