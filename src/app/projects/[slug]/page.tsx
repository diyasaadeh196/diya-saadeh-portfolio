import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS, getProjectBySlug } from "@/data/projects";
import { PROFILE } from "@/data/profile";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProjectDetailClient } from "@/components/ProjectDetailClient";

const SITE_URL = "https://diya-saadeh-portfolio.saadeh-diya.workers.dev";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | Diya Saadeh" };
  }
  const url = `${SITE_URL}/projects/${project.slug}`;
  return {
    title: `${project.name} — ${project.tagline} | Diya Saadeh`,
    description: project.shortDescription,
    keywords: [project.name, project.category, ...project.techStack, "Diya Saadeh"],
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | Diya Saadeh`,
      description: project.shortDescription,
      url,
      type: "website",
      images: [
        {
          url: project.coverMedia.src,
          width: 1600,
          height: 900,
          alt: project.coverMedia.alt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.name} | Diya Saadeh`,
      description: project.shortDescription,
      images: [project.coverMedia.src],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject = PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.shortDescription,
    url: `${SITE_URL}/projects/${project.slug}`,
    image: `${SITE_URL}${project.coverMedia.src}`,
    applicationCategory:
      project.slug === "harmony-taskbar" ? "UtilitiesApplication" : "BusinessApplication",
    operatingSystem: project.platforms.join(", "),
    author: {
      "@type": "Person",
      name: PROFILE.name,
      url: SITE_URL,
    },
    ...(project.sourceCodeUrl ? { codeRepository: project.sourceCodeUrl } : {}),
    ...(project.liveDemoUrl ? { downloadUrl: project.liveDemoUrl } : {}),
    ...(project.slug === "harmony-taskbar"
      ? {
          softwareVersion: "1.0.0",
          license: "https://www.gnu.org/licenses/gpl-3.0.html",
          offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD",
          },
        }
      : {}),
  };

  return (
    <div className="min-h-screen bg-[#090a0d] text-slate-50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <Navbar />
      <ProjectDetailClient
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
      <Footer />
    </div>
  );
}
