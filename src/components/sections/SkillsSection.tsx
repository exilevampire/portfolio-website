"use client";
import { SkillData } from "@/types";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useEffect, useRef, useState } from "react";

interface Props {
  skills: SkillData[];
}

const categoryLabel: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  tools: "Tools & DevOps",
};

function SkillBar({ skill }: { skill: SkillData }) {
  const [width, setWidth] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setWidth(skill.level); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [skill.level]);

  return (
    <div ref={ref} className="group">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          {skill.icon_url && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={skill.icon_url} alt={skill.name} className="w-5 h-5 object-contain" />
          )}
          <span className="text-sm font-medium text-gray-200">{skill.name}</span>
        </div>
        <span className="text-xs text-indigo-400 font-medium">{skill.level}%</span>
      </div>
      <div className="h-2 bg-white/5 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-indigo-400 transition-all duration-1000 ease-out"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
}

export function SkillsSection({ skills }: Props) {
  const grouped = skills.reduce<Record<string, SkillData[]>>((acc, s) => {
    (acc[s.category] = acc[s.category] || []).push(s);
    return acc;
  }, {});

  return (
    <section id="skills" className="py-20 px-4 bg-white/2">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="ทักษะ" subtitle="Skills & Technologies" />

        <div className="grid md:grid-cols-3 gap-6">
          {Object.entries(grouped).map(([cat, catSkills]) => (
            <div key={cat} className="bg-white/3 border border-white/8 rounded-2xl p-6">
              <h3 className="text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-5">
                {categoryLabel[cat] ?? cat}
              </h3>
              <div className="space-y-4">
                {catSkills.map((s) => (
                  <SkillBar key={s.id} skill={s} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
