import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ExternalLink, Github, Calendar } from "lucide-react";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id: Number(id) } });
  if (!project) return { title: "Not Found" };
  return {
    title: `${project.title_en} — Portfolio`,
    description: project.desc_en ?? undefined,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { id } = await params;
  const project = await prisma.project.findUnique({
    where: { id: Number(id) },
    include: { tags: true },
  });

  if (!project || project.status !== "published") notFound();

  return (
    <main className="min-h-screen bg-gray-950 px-4 py-16">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-gray-400 hover:text-indigo-400 text-sm mb-8 transition-colors"
        >
          <ArrowLeft size={16} /> กลับไปหน้าผลงาน
        </Link>

        {/* Thumbnail */}
        {project.thumbnail_url && (
          <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-8 border border-white/8">
            <Image
              src={project.thumbnail_url}
              alt={project.title_en}
              fill
              className="object-cover"
              priority
            />
          </div>
        )}

        {/* Header */}
        <div className="mb-6">
          <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
            <div>
              <h1 className="text-3xl font-bold text-white">{project.title_en}</h1>
              <p className="text-indigo-300 mt-1">{project.title_th}</p>
            </div>
            {project.year && (
              <span className="flex items-center gap-1 text-gray-400 text-sm">
                <Calendar size={14} /> {project.year}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mb-4">
            {project.tags.map((t) => (
              <span key={t.id} className="px-3 py-1 text-xs rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                {t.tag}
              </span>
            ))}
          </div>

          <div className="flex gap-3">
            {project.live_url && (
              <a
                href={project.live_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm rounded-lg transition-colors"
              >
                <ExternalLink size={14} /> Live Demo
              </a>
            )}
            {project.repo_url && (
              <a
                href={project.repo_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 text-sm rounded-lg border border-white/10 transition-colors"
              >
                <Github size={14} /> Source Code
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <div className="bg-white/3 border border-white/8 rounded-2xl p-6 md:p-8 space-y-6">
          {project.desc_en && (
            <div>
              <h2 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">Description</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{project.desc_en}</p>
            </div>
          )}
          {project.desc_th && (
            <div className="border-t border-white/8 pt-6">
              <h2 className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">คำอธิบาย</h2>
              <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{project.desc_th}</p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
