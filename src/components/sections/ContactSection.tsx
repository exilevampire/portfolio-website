"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "react-hot-toast";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Button } from "@/components/ui/Button";
import { AboutData } from "@/types";
import { Mail, Github, Linkedin, Send } from "lucide-react";

const schema = z.object({
  sender_name: z.string().min(1, "กรุณากรอกชื่อ").max(100),
  sender_email: z.string().email("อีเมลไม่ถูกต้อง"),
  project_type: z.string().optional(),
  message: z.string().min(10, "กรุณากรอกข้อความอย่างน้อย 10 ตัวอักษร").max(5000),
});

type FormData = z.infer<typeof schema>;

interface Props {
  about: AboutData | null;
}

export function ContactSection({ about }: Props) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      toast.success("ส่งข้อความเรียบร้อยแล้ว! จะติดต่อกลับโดยเร็วที่สุด");
      reset();
    } catch {
      toast.error("เกิดข้อผิดพลาด กรุณาลองใหม่อีกครั้ง");
    }
  };

  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="ติดต่อ" subtitle="Get in Touch" />

        <div className="grid md:grid-cols-5 gap-8">
          {/* Info */}
          <div className="md:col-span-2 space-y-6">
            <p className="text-gray-400 text-sm leading-relaxed">
              สนใจร่วมงานหรือมีโปรเจกต์ที่อยากพูดคุย? ส่งข้อความมาได้เลย
            </p>

            <div className="space-y-4">
              {about?.email_contact && (
                <a href={`mailto:${about.email_contact}`} className="flex items-center gap-3 text-gray-400 hover:text-indigo-400 transition-colors text-sm group">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center group-hover:border-indigo-500/30 transition-colors">
                    <Mail size={16} />
                  </div>
                  {about.email_contact}
                </a>
              )}
              {about?.github_url && (
                <a href={about.github_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-indigo-400 transition-colors text-sm group">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center group-hover:border-indigo-500/30 transition-colors">
                    <Github size={16} />
                  </div>
                  GitHub
                </a>
              )}
              {about?.linkedin_url && (
                <a href={about.linkedin_url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 hover:text-indigo-400 transition-colors text-sm group">
                  <div className="w-9 h-9 rounded-lg bg-white/5 border border-white/8 flex items-center justify-center group-hover:border-indigo-500/30 transition-colors">
                    <Linkedin size={16} />
                  </div>
                  LinkedIn
                </a>
              )}
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="md:col-span-3 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <input
                  {...register("sender_name")}
                  placeholder="ชื่อของคุณ *"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/7 transition-all"
                />
                {errors.sender_name && (
                  <p className="text-red-400 text-xs mt-1">{errors.sender_name.message}</p>
                )}
              </div>
              <div>
                <input
                  {...register("sender_email")}
                  type="email"
                  placeholder="อีเมล *"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/7 transition-all"
                />
                {errors.sender_email && (
                  <p className="text-red-400 text-xs mt-1">{errors.sender_email.message}</p>
                )}
              </div>
            </div>

            <select
              {...register("project_type")}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-gray-400 focus:outline-none focus:border-indigo-500/50 transition-all"
            >
              <option value="">ประเภทงาน (ไม่บังคับ)</option>
              <option value="website">Website Development</option>
              <option value="webapp">Web Application</option>
              <option value="mobile">Mobile App</option>
              <option value="consulting">Consulting</option>
              <option value="other">อื่นๆ</option>
            </select>

            <div>
              <textarea
                {...register("message")}
                rows={5}
                placeholder="ข้อความของคุณ *"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:bg-white/7 transition-all resize-none"
              />
              {errors.message && (
                <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
              )}
            </div>

            <Button type="submit" disabled={isSubmitting} size="lg" className="w-full">
              <Send size={16} />
              {isSubmitting ? "กำลังส่ง..." : "ส่งข้อความ"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
