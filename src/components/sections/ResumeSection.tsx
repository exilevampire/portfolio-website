import { ResumeItemData } from "@/types";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Briefcase, GraduationCap } from "lucide-react";

interface Props {
  items: ResumeItemData[];
  cvUrl?: string | null;
}

function TimelineItem({ item }: { item: ResumeItemData }) {
  const Icon = item.type === "experience" ? Briefcase : GraduationCap;
  return (
    <div className="relative pl-8 pb-8 last:pb-0">
      {/* Line */}
      <div className="absolute left-3 top-3 bottom-0 w-px bg-white/8 last:hidden" />
      {/* Dot */}
      <div className="absolute left-0 top-1 w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-500/50 flex items-center justify-center">
        <Icon size={12} className="text-indigo-400" />
      </div>

      <div className="bg-white/3 border border-white/8 rounded-xl p-4 hover:border-indigo-500/20 transition-colors">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-1">
          <div>
            <h4 className="font-semibold text-white text-sm">{item.title_en}</h4>
            <p className="text-gray-500 text-xs">{item.title_th}</p>
          </div>
          <span className="text-xs text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded-full whitespace-nowrap">
            {item.period_start} — {item.period_end ?? "ปัจจุบัน"}
          </span>
        </div>
        {item.organization && (
          <p className="text-indigo-300 text-sm mb-2">{item.organization}</p>
        )}
        {item.description_en && (
          <p className="text-gray-400 text-sm leading-relaxed">{item.description_en}</p>
        )}
      </div>
    </div>
  );
}

export function ResumeSection({ items, cvUrl }: Props) {
  const experience = items.filter((i) => i.type === "experience");
  const education = items.filter((i) => i.type === "education");

  return (
    <section id="resume" className="py-20 px-4 bg-white/2">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="ประสบการณ์" subtitle="Resume & Education" />

        {cvUrl && (
          <div className="text-center mb-10">
            <a
              href={cvUrl}
              download
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg transition-colors shadow-lg shadow-indigo-500/20"
            >
              Download CV (PDF)
            </a>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-6">
              <Briefcase size={16} /> Experience
            </h3>
            {experience.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
            {experience.length === 0 && <p className="text-gray-600 text-sm">ยังไม่มีข้อมูล</p>}
          </div>

          <div>
            <h3 className="flex items-center gap-2 text-sm font-semibold text-indigo-400 uppercase tracking-wider mb-6">
              <GraduationCap size={16} /> Education
            </h3>
            {education.map((item) => (
              <TimelineItem key={item.id} item={item} />
            ))}
            {education.length === 0 && <p className="text-gray-600 text-sm">ยังไม่มีข้อมูล</p>}
          </div>
        </div>
      </div>
    </section>
  );
}
