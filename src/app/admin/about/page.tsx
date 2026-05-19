"use client";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Save, Upload } from "lucide-react";

interface AboutForm {
  name_th: string;
  name_en: string;
  title_th: string;
  title_en: string;
  bio_th: string;
  bio_en: string;
  location: string;
  email_contact: string;
  github_url: string;
  linkedin_url: string;
  photo_url: string;
  cv_url: string;
  is_active: boolean;
}

export default function AdminAboutPage() {
  const { register, handleSubmit, reset, watch } = useForm<AboutForm>();
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    fetch("/api/about")
      .then((r) => r.json())
      .then((data) => { if (data) reset(data); setLoading(false); });
  }, [reset]);

  const onSubmit = async (data: AboutForm) => {
    const res = await fetch("/api/about", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) toast.success("บันทึกสำเร็จ");
    else toast.error("เกิดข้อผิดพลาด");
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (data.url) {
      reset({ ...watch(), photo_url: data.url });
      toast.success("อัปโหลดรูปสำเร็จ");
    }
  };

  const handleCvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (data.url) {
      reset({ ...watch(), cv_url: data.url });
      toast.success("อัปโหลด CV สำเร็จ");
    }
  };

  if (loading) return <div className="text-gray-400">กำลังโหลด...</div>;

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-white mb-1">About Me</h1>
      <p className="text-gray-500 text-sm mb-8">ข้อมูลส่วนตัวที่แสดงบนหน้าเว็บ</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        {/* Photo upload */}
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-2">รูปโปรไฟล์</label>
          <div className="flex items-center gap-3">
            <input {...register("photo_url")} placeholder="URL รูปโปรไฟล์" className="input flex-1" />
            <label className="cursor-pointer">
              <input type="file" accept="image/*" className="hidden" onChange={handlePhotoUpload} />
              <span className="inline-flex items-center gap-1.5 px-3 py-2 text-sm bg-white/5 border border-white/10 text-gray-400 hover:text-white rounded-lg transition-colors">
                <Upload size={14} /> {uploading ? "..." : "Upload"}
              </span>
            </label>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="ชื่อ (ภาษาไทย)" reg={register("name_th")} />
          <Field label="ชื่อ (English)" reg={register("name_en")} />
          <Field label="ตำแหน่ง (ภาษาไทย)" reg={register("title_th")} />
          <Field label="ตำแหน่ง (English)" reg={register("title_en")} />
        </div>

        <TextareaField label="Bio (ภาษาไทย)" reg={register("bio_th")} />
        <TextareaField label="Bio (English)" reg={register("bio_en")} />

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Location" reg={register("location")} />
          <Field label="Email ติดต่อ" reg={register("email_contact")} type="email" />
          <Field label="GitHub URL" reg={register("github_url")} />
          <Field label="LinkedIn URL" reg={register("linkedin_url")} />
        </div>

        {/* CV upload */}
        <div>
          <label className="block text-xs font-medium text-gray-400 mb-2">CV / Resume (PDF)</label>
          <div className="flex items-center gap-3">
            <input {...register("cv_url")} placeholder="URL ไฟล์ CV" className="input flex-1" />
            <label className="cursor-pointer">
              <input type="file" accept=".pdf" className="hidden" onChange={handleCvUpload} />
              <span className="inline-flex items-center gap-1.5 px-3 py-2 text-sm bg-white/5 border border-white/10 text-gray-400 hover:text-white rounded-lg transition-colors">
                <Upload size={14} /> {uploading ? "..." : "Upload"}
              </span>
            </label>
          </div>
        </div>

        <label className="flex items-center gap-2 cursor-pointer">
          <input type="checkbox" {...register("is_active")} className="w-4 h-4 rounded" />
          <span className="text-sm text-gray-300">แสดงบนหน้าเว็บ (Active)</span>
        </label>

        <Button type="submit" size="lg">
          <Save size={16} /> บันทึก
        </Button>
      </form>
    </div>
  );
}

function Field({ label, reg, type = "text" }: { label: string; reg: object; type?: string }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-400 mb-1.5">{label}</label>
      <input type={type} {...reg} className="input" />
    </div>
  );
}

function TextareaField({ label, reg }: { label: string; reg: object }) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-400 mb-1.5">{label}</label>
      <textarea rows={3} {...reg} className="input resize-none" />
    </div>
  );
}
