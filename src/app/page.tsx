import { prisma } from "@/lib/prisma";
import { Navbar } from "@/components/ui/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { ResumeSection } from "@/components/sections/ResumeSection";
import { ContactSection } from "@/components/sections/ContactSection";
import type { Metadata } from "next";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const about = await prisma.about.findFirst({ where: { is_active: true } });
  return {
    title: about ? `${about.name_en} — Portfolio` : "Portfolio",
    description: about?.bio_en ?? "Personal Developer Portfolio",
    openGraph: {
      title: about ? `${about.name_en} — Portfolio` : "Portfolio",
      description: about?.bio_en ?? "Personal Developer Portfolio",
      images: about?.photo_url ? [{ url: about.photo_url }] : [],
    },
  };
}

export default async function HomePage() {
  const [about, skills, projects, resumeItems] = await Promise.all([
    prisma.about.findFirst({ where: { is_active: true } }),
    prisma.skill.findMany({
      where: { is_visible: true },
      orderBy: [{ category: "asc" }, { sort_order: "asc" }],
    }),
    prisma.project.findMany({
      where: { status: "published" },
      include: { tags: true },
      orderBy: [{ is_featured: "desc" }, { sort_order: "asc" }, { created_at: "desc" }],
    }),
    prisma.resumeItem.findMany({
      orderBy: [{ type: "asc" }, { period_start: "desc" }],
    }),
  ]);

  return (
    <>
      <Navbar />
      <main>
        <HeroSection about={about} />
        <AboutSection about={about} />
        <SkillsSection skills={skills} />
        <ProjectsSection projects={projects} />
        <ResumeSection items={resumeItems} cvUrl={about?.cv_url} />
        <ContactSection about={about} />
      </main>

      <footer className="border-t border-white/5 py-8 text-center text-xs text-gray-600">
        <p>© {new Date().getFullYear()} {about?.name_en ?? "Portfolio"}. Built with Next.js & MySQL.</p>
      </footer>
    </>
  );
}
