import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  titleLead: string;
  titleAccent: string;
  subtitle?: string;
}

export function SectionHeader({
  eyebrow,
  titleLead,
  titleAccent,
  subtitle,
}: SectionHeaderProps) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <span className="font-mono text-xs font-semibold tracking-[0.18em] text-[#2ea384] uppercase">
        {eyebrow}
      </span>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[42px] lg:leading-[1.12]">
        {titleLead} <span className="text-gradient-accent">{titleAccent}</span>
      </h2>
      <div className="bg-gradient-accent mx-auto mt-4 h-1 w-16 rounded-full" />
      {subtitle && (
        <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
