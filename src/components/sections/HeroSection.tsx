"use client";
import { AboutData } from "@/types";
import { Github, Linkedin, Mail, Download, ChevronDown } from "lucide-react";
import Image from "next/image";

interface Props {
  about: AboutData | null;
}

export function HeroSection({ about }: Props) {
  if (!about) return null;

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 pt-16 overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/30 via-gray-950 to-gray-950 pointer-events-none" />
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto w-full flex flex-col-reverse md:flex-row items-center gap-10 md:gap-16">
        {/* Text */}
        <div className="flex-1 text-center md:text-left animate-fade-in-up">
          <p className="text-indigo-400 text-sm font-medium tracking-widest uppercase mb-3">
            Hello, I&apos;m
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-2">
            {about.name_en}
          </h1>
          <h2 className="text-xl md:text-2xl text-indigo-300 font-medium mb-4">
            {about.title_en}
          </h2>
          {about.bio_en && (
            <p className="text-gray-400 text-base md:text-lg max-w-xl mx-auto md:mx-0 mb-8">
              {about.bio_en}
            </p>
          )}

          {/* Social links */}
          <div className="flex items-center gap-3 justify-center md:justify-start mb-8">
            {about.github_url && (
              <a
                href={about.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-indigo-500/20 border border-white/10 hover:border-indigo-500/50 text-gray-400 hover:text-indigo-400 transition-all"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            )}
            {about.linkedin_url && (
              <a
                href={about.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-white/5 hover:bg-indigo-500/20 border border-white/10 hover:border-indigo-500/50 text-gray-400 hover:text-indigo-400 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            )}
            {about.email_contact && (
              <a
                href={`mailto:${about.email_contact}`}
                className="p-2.5 rounded-full bg-white/5 hover:bg-indigo-500/20 border border-white/10 hover:border-indigo-500/50 text-gray-400 hover:text-indigo-400 transition-all"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            )}
          </div>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <a
              href="#contact"
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors shadow-lg shadow-indigo-500/20"
            >
              ติดต่อฉัน
            </a>
            {about.cv_url && (
              <a
                href={about.cv_url}
                download
                className="px-6 py-3 border border-white/10 hover:border-indigo-500/50 text-gray-300 hover:text-white font-medium rounded-lg transition-all flex items-center gap-2 hover:bg-indigo-500/10"
              >
                <Download size={16} />
                Download CV
              </a>
            )}
          </div>
        </div>

        {/* Avatar */}
        {about.photo_url && (
          <div className="flex-shrink-0">
            <div className="relative w-48 h-48 md:w-64 md:h-64">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 blur-md opacity-50" />
              <Image
                src={about.photo_url}
                alt={about.name_en}
                fill
                className="object-cover rounded-full border-2 border-indigo-500/30 relative"
                priority
              />
            </div>
          </div>
        )}
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-indigo-400 transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown size={28} />
      </a>
    </section>
  );
}
