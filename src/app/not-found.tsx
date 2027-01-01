"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { UI_AR } from "@/data/translations";

export default function NotFound() {
  const { isRtl } = useLanguage();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#090a0d] px-4 text-center text-slate-50">
      <span className="font-mono text-sm font-semibold text-[#2ea384]">404</span>
      <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
        {isRtl ? UI_AR.notFound.title : "Page Not Found"}
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-400">
        {isRtl
          ? UI_AR.notFound.description
          : "The page or project case study you requested doesn't exist. Return to the portfolio to explore all documented projects."}
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center gap-2 rounded-xl border border-[#0d6e57]/70 bg-[#00392C] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-[#004d3b] hover:shadow-[0_0_24px_rgba(0,57,44,0.8)]"
      >
        <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
        {isRtl ? UI_AR.notFound.backBtn : "Back to Portfolio"}
      </Link>
    </div>
  );
}
