"use client";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Plus, Pencil, Trash2, X, Save, Upload, ExternalLink, Github } from "lucide-react";
import { ProjectData } from "@/types";

const DEFAULT: Partial<ProjectData> & { tagsInput?: string } = {
  title_th: "", title_en: "", desc_th: "", desc_en: "",
  thumbnail_url: "", live_url: "", repo_url: "", year: new Date().getFullYear(),
  is_featured: false, status: "draft", sort_order: 0, tagsInput: "",
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [editing, setEditing] = useState<typeof DEFAULT | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [uploading, setUploading] = useState(false);

  const load = () => fetch("/api/projects?admin=1").then((r) => r.json()).then(setProjects);
  useEffect(() => { load(); }, []);

  const openEdit = (p?: ProjectData) => {
    if (p) {
      setEditing({ ...p, tagsInput: p.tags.map((t) => t.tag).join(", ") });
      setIsNew(false);
    } else {
      setEditing({ ...DEFAULT });
      setIsNew(true);
    }
  };

  const save = async () => {
    if (!editing) return;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { tagsInput, tags: _tags, ...rest } = editing as typeof DEFAULT & { tags?: unknown };
    const payload = { ...rest, tags: tagsInput ? tagsInput.split(",").map((t: string) => t.trim()).filter(Boolean) : [] };
    const method = isNew ? "POST" : "PUT";
    const url = isNew ? "/api/projects" : `/api/projects/${editing.id}`;
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    if (res.ok) { toast.success("บันทึกสำเร็จ"); setEditing(null); load(); }
    else toast.error("เกิดข้อผิดพลาด");
  };

  const del = async (id: number) => {
    if (!confirm("ลบโปรเจกต์นี้?")) return;
    await fetch(`/api/projects/${id}`, { method: "DELETE" });
    toast.success("ลบแล้ว");
    load();
  };

  const uploadThumb = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editing) return;
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (data.url) { setEditing({ ...editing, thumbnail_url: data.url }); toast.success("อัปโหลดสำเร็จ"); }
  };

  const set = (key: string, val: unknown) => setEditing((prev) => prev ? { ...prev, [key]: val } : null);

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Projects</h1>
          <p className="text-gray-500 text-sm">จัดการผลงาน</p>
        </div>
        <Button onClick={() => openEdit()}><Plus size={16} /> เพิ่มโปรเจกต์</Button>
      </div>

      {editing && (
        <div className="mb-6 bg-white/3 border border-indigo-500/20 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-indigo-400">{isNew ? "เพิ่มโปรเจกต์ใหม่" : "แก้ไขโปรเจกต์"}</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">ชื่อ (TH)</label><input className="input" value={editing.title_th ?? ""} onChange={(e) => set("title_th", e.target.value)} /></div>
            <div><label className="label">ชื่อ (EN)</label><input className="input" value={editing.title_en ?? ""} onChange={(e) => set("title_en", e.target.value)} /></div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">รายละเอียด (TH)</label><textarea rows={3} className="input resize-none" value={editing.desc_th ?? ""} onChange={(e) => set("desc_th", e.target.value)} /></div>
            <div><label className="label">รายละเอียด (EN)</label><textarea rows={3} className="input resize-none" value={editing.desc_en ?? ""} onChange={(e) => set("desc_en", e.target.value)} /></div>
          </div>
          <div>
            <label className="label">Thumbnail</label>
            <div className="flex gap-2">
              <input className="input flex-1" value={editing.thumbnail_url ?? ""} onChange={(e) => set("thumbnail_url", e.target.value)} placeholder="/uploads/..." />
              <label className="cursor-pointer">
                <input type="file" accept="image/*" className="hidden" onChange={uploadThumb} />
                <span className="inline-flex items-center gap-1 px-3 py-2 text-sm bg-white/5 border border-white/10 text-gray-400 hover:text-white rounded-lg transition-colors">
                  <Upload size={14} />{uploading ? "..." : "Upload"}
                </span>
              </label>
            </div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div><label className="label">Live URL</label><input className="input" value={editing.live_url ?? ""} onChange={(e) => set("live_url", e.target.value)} placeholder="https://..." /></div>
            <div><label className="label">Repo URL</label><input className="input" value={editing.repo_url ?? ""} onChange={(e) => set("repo_url", e.target.value)} placeholder="https://github.com/..." /></div>
            <div><label className="label">ปี</label><input type="number" className="input" value={editing.year ?? ""} onChange={(e) => set("year", Number(e.target.value))} /></div>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            <div><label className="label">Status</label>
              <select className="input" value={editing.status ?? "draft"} onChange={(e) => set("status", e.target.value)}>
                <option value="draft">Draft</option><option value="published">Published</option>
              </select>
            </div>
            <div><label className="label">Sort Order</label><input type="number" className="input" value={editing.sort_order ?? 0} onChange={(e) => set("sort_order", Number(e.target.value))} /></div>
            <div><label className="label">Tags (คั่นด้วย ,)</label><input className="input" value={editing.tagsInput ?? ""} onChange={(e) => set("tagsInput", e.target.value)} placeholder="Next.js, MySQL" /></div>
          </div>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={editing.is_featured ?? false} onChange={(e) => set("is_featured", e.target.checked)} />
            <span className="text-sm text-gray-300">Featured (แสดงในหน้าหลัก)</span>
          </label>
          <div className="flex gap-2">
            <Button onClick={save}><Save size={14} /> บันทึก</Button>
            <Button variant="ghost" onClick={() => setEditing(null)}><X size={14} /> ยกเลิก</Button>
          </div>
        </div>
      )}

      <div className="bg-white/3 border border-white/8 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              {["ชื่อโปรเจกต์", "Tags", "Status", "Links", ""].map((h) => (
                <th key={h} className="text-left text-xs text-gray-500 px-4 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/2">
                <td className="px-4 py-3">
                  <p className="text-gray-200 font-medium truncate max-w-[180px]">{p.title_en}</p>
                  {p.is_featured && <span className="text-xs text-amber-400">★ Featured</span>}
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <div className="flex flex-wrap gap-1">
                    {p.tags.slice(0, 3).map((t) => <span key={t.id} className="text-xs px-1.5 py-0.5 bg-indigo-500/10 text-indigo-400 rounded">{t.tag}</span>)}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${p.status === "published" ? "bg-green-500/10 text-green-400" : "bg-gray-500/10 text-gray-400"}`}>{p.status}</span>
                </td>
                <td className="px-4 py-3 hidden sm:table-cell">
                  <div className="flex gap-1">
                    {p.live_url && <a href={p.live_url} target="_blank" rel="noopener noreferrer" className="p-1 text-gray-500 hover:text-indigo-400 transition-colors"><ExternalLink size={13} /></a>}
                    {p.repo_url && <a href={p.repo_url} target="_blank" rel="noopener noreferrer" className="p-1 text-gray-500 hover:text-indigo-400 transition-colors"><Github size={13} /></a>}
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 justify-end">
                    <button onClick={() => openEdit(p)} className="p-1.5 text-gray-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors"><Pencil size={14} /></button>
                    <button onClick={() => del(p.id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {projects.length === 0 && <p className="text-center text-gray-500 text-sm py-8">ยังไม่มีโปรเจกต์</p>}
      </div>
    </div>
  );
}
