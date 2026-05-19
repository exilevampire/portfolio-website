"use client";
import { ProjectData } from "@/types";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, Star } from "lucide-react";

interface Props {
  projects: ProjectData[];
}

export function ProjectsSection({ projects }: Props) {
  const allTags = ["ทั้งหมด", ...Array.from(new Set(projects.flatMap((p) => p.tags.map((t) => t.tag))))];
  const [activeTag, setActiveTag] = useState("ทั้งหมด");

  const filtered = activeTag === "ทั้งหมด"
    ? projects
    : projects.filter((p) => p.tags.some((t) => t.tag === activeTag));

  return (
    <section id="projects" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="ผลงาน" subtitle="Projects & Works" />

        {/* Filter */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-1.5 rounded-full text-sm transition-all ${
                activeTag === tag
                  ? "bg-indigo-600 text-white shadow-lg shadow-indigo-500/20"
                  : "bg-white/5 text-gray-400 hover:text-white border border-white/10 hover:border-indigo-500/30"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <article
              key={project.id}
              className="group bg-white/3 border border-white/8 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 flex flex-col"
            >
              {/* Thumbnail */}
              <div className="relative h-44 bg-gradient-to-br from-indigo-900/30 to-gray-900 overflow-hidden flex-shrink-0">
                {project.thumbnail_url ? (
                  <Image
                    src={project.thumbnail_url}
                    alt={project.title_en}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-indigo-500/30">
                    <span className="text-6xl font-bold">{project.title_en.charAt(0)}</span>
                  </div>
                )}
                {project.is_featured && (
                  <span className="absolute top-3 right-3 flex items-center gap-1 bg-amber-500/90 text-amber-950 text-xs font-semibold px-2 py-0.5 rounded-full">
                    <Star size={10} /> Featured
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="font-semibold text-white text-base mb-1 line-clamp-1">
                  {project.title_en}
                </h3>
                <p className="text-gray-400 text-sm mb-3 line-clamp-1">{project.title_th}</p>
                {project.desc_en && (
                  <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4 flex-1">
                    {project.desc_en}
                  </p>
                )}

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((t) => (
                    <span
                      key={t.id}
                      className="px-2 py-0.5 text-xs rounded-md bg-indigo-500/10 text-indigo-400 border border-indigo-500/20"
                    >
                      {t.tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-2 mt-auto">
                  <Link
                    href={`/projects/${project.id}`}
                    className="flex-1 text-center text-sm py-2 rounded-lg bg-indigo-600/20 text-indigo-400 hover:bg-indigo-600/30 border border-indigo-500/20 transition-colors"
                  >
                    ดูรายละเอียด
                  </Link>
                  {project.live_url && (
                    <a
                      href={project.live_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white border border-white/10 hover:border-white/20 transition-colors"
                      aria-label="Live site"
                    >
                      <ExternalLink size={16} />
                    </a>
                  )}
                  {project.repo_url && (
                    <a
                      href={project.repo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-lg bg-white/5 text-gray-400 hover:text-white border border-white/10 hover:border-white/20 transition-colors"
                      aria-label="GitHub repo"
                    >
                      <Github size={16} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-gray-500 py-12">ไม่มีผลงานในหมวดนี้</p>
        )}
      </div>
    </section>
  );
}
