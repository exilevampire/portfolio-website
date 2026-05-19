export type Lang = "th" | "en";

export interface AboutData {
  id: number;
  name_th: string;
  name_en: string;
  title_th: string;
  title_en: string;
  bio_th: string | null;
  bio_en: string | null;
  photo_url: string | null;
  location: string | null;
  email_contact: string | null;
  github_url: string | null;
  linkedin_url: string | null;
  cv_url: string | null;
  is_active: boolean;
}

export interface SkillData {
  id: number;
  name: string;
  category: string;
  level: number;
  icon_url: string | null;
  sort_order: number;
  is_visible: boolean;
}

export interface ProjectData {
  id: number;
  title_th: string;
  title_en: string;
  desc_th: string | null;
  desc_en: string | null;
  thumbnail_url: string | null;
  live_url: string | null;
  repo_url: string | null;
  year: number | null;
  is_featured: boolean;
  status: string;
  sort_order: number;
  tags: { id: number; tag: string }[];
}

export interface ResumeItemData {
  id: number;
  type: string;
  title_th: string;
  title_en: string;
  organization: string | null;
  period_start: number;
  period_end: number | null;
  description_th: string | null;
  description_en: string | null;
  sort_order: number;
}

export interface ContactMessage {
  id: number;
  sender_name: string;
  sender_email: string;
  project_type: string | null;
  message: string;
  is_read: boolean;
  created_at: string;
  ip_address: string | null;
}
