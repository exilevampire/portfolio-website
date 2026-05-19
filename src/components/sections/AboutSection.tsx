import { AboutData } from "@/types";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { MapPin, Mail, Github, Linkedin } from "lucide-react";

interface Props {
  about: AboutData | null;
}

export function AboutSection({ about }: Props) {
  if (!about) return null;

  return (
    <section id="about" className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <SectionTitle title="เกี่ยวกับฉัน" subtitle="About Me" />

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Thai bio */}
          <div className="bg-white/3 border border-white/8 rounded-2xl p-6 md:p-8">
            <p className="text-gray-300 leading-relaxed text-base">{about.bio_th}</p>

            <div className="mt-6 space-y-3">
              {about.location && (
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <MapPin size={16} className="text-indigo-400 flex-shrink-0" />
                  {about.location}
                </div>
              )}
              {about.email_contact && (
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Mail size={16} className="text-indigo-400 flex-shrink-0" />
                  <a href={`mailto:${about.email_contact}`} className="hover:text-indigo-400 transition-colors">
                    {about.email_contact}
                  </a>
                </div>
              )}
              {about.github_url && (
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Github size={16} className="text-indigo-400 flex-shrink-0" />
                  <a href={about.github_url} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors truncate">
                    {about.github_url.replace("https://", "")}
                  </a>
                </div>
              )}
              {about.linkedin_url && (
                <div className="flex items-center gap-2 text-gray-400 text-sm">
                  <Linkedin size={16} className="text-indigo-400 flex-shrink-0" />
                  <a href={about.linkedin_url} target="_blank" rel="noopener noreferrer" className="hover:text-indigo-400 transition-colors truncate">
                    {about.linkedin_url.replace("https://", "")}
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* English bio */}
          <div className="bg-white/3 border border-white/8 rounded-2xl p-6 md:p-8">
            <p className="text-gray-300 leading-relaxed text-base">{about.bio_en}</p>

            <div className="mt-6 border-t border-white/8 pt-6">
              <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
                {about.title_en}
              </h3>
              <p className="text-indigo-300 text-sm">{about.name_en}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
