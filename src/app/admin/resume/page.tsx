"use client";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import { ResumeItemData } from "@/types";

const DEFAULT: Partial<ResumeItemData> = {
  type: "experience", title_th: "", title_en: "", organization: "",
  period_start: new Date().getFullYear(), period_end: undefined,
  description_th: "", description_en: "", sort_order: 0,
};

export default function AdminResumePage() {
  const [items, setItems] = useState<ResumeItemData[]>([]);
  const [editing, setEditing] = useState<Partial<ResumeItemData> | null>(null);
  const [isNew, setIsNew] = useState(false);

  const load = () => fetch("/api/resume").then((r) => r.json()).then(setItems);
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    const method = isNew ? "POST" : "PUT";
    const url = isNew ? "/api/resume" : `/api/resume/${editing.id}`;
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    if (res.ok) { toast.success("บันทึกสำเร็จ"); setEditing(null); load(); }
    else toast.error("เกิดข้อผิดพลาด");
  };

  const del = async (id: number) => {
    if (!confirm("ลบรายการนี้?")) return;
    await fetch(`/api/resume/${id}`, { method: "DELETE" });
    toast.success("ลบแล้ว");
    load();
  };

  const set = (key: string, val: unknown) => setEditing((prev) => prev ? { ...prev, [key]: val } : null);

  const experience = items.filter((i) => i.type === "experience");
  const education = items.filter((i) => i.type === "education");

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Resume</h1>
          <p className="text-gray-500 text-sm">ประสบการณ์และการศึกษา</p>
        </div>
        <Button onClick={() => { setEditing({ ...DEFAULT }); setIsNew(true); }}><Plus size={16} /> เพิ่มรายการ</Button>
      </div>

      {editing && (
        <div className="mb-6 bg-white/3 border border-indigo-500/20 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-indigo-400">{isNew ? "เพิ่มรายการใหม่" : "แก้ไขรายการ"}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div><label className="label">ประเภท</label>
              <select className="input" value={editing.type ?? "experience"} onChange={(e) => set("type", e.target.value)}>
                <option value="experience">Experience</option>
                <option value="education">Education</option>
              </select>
            </div>
            <div><label className="label">ปีเริ่มต้น</label><input type="number" className="input" value={editing.period_start ?? ""} onChange={(e) => set("period_start", Number(e.target.value))} /></div>
            <div><label className="label">ปีสิ้นสุด (ว่าง = ปัจจุบัน)</label><input type="number" className="input" value={editing.period_end ?? ""} onChange={(e) => set("period_end", e.target.value ? Number(e.target.value) : null)} /></div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">ตำแหน่ง/ชื่อสถาบัน (TH)</label><input className="input" value={editing.title_th ?? ""} onChange={(e) => set("title_th", e.target.value)} /></div>
            <div><label className="label">ตำแหน่ง/ชื่อสถาบัน (EN)</label><input className="input" value={editing.title_en ?? ""} onChange={(e) => set("title_en", e.target.value)} /></div>
          </div>
          <div><label className="label">องค์กร/มหาวิทยาลัย</label><input className="input" value={editing.organization ?? ""} onChange={(e) => set("organization", e.target.value)} /></div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div><label className="label">รายละเอียด (TH)</label><textarea rows={3} className="input resize-none" value={editing.description_th ?? ""} onChange={(e) => set("description_th", e.target.value)} /></div>
            <div><label className="label">รายละเอียด (EN)</label><textarea rows={3} className="input resize-none" value={editing.description_en ?? ""} onChange={(e) => set("description_en", e.target.value)} /></div>
          </div>
          <div className="flex gap-2">
            <Button onClick={save}><Save size={14} /> บันทึก</Button>
            <Button variant="ghost" onClick={() => setEditing(null)}><X size={14} /> ยกเลิก</Button>
          </div>
        </div>
      )}

      {[{ label: "Experience", data: experience }, { label: "Education", data: education }].map(({ label, data }) => (
        <div key={label} className="mb-6">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">{label}</h2>
          <div className="bg-white/3 border border-white/8 rounded-xl overflow-hidden">
            <table className="w-full text-sm">
              <thead><tr className="border-b border-white/5">
                {["ตำแหน่ง", "องค์กร", "ช่วงเวลา", ""].map((h) => (
                  <th key={h} className="text-left text-xs text-gray-500 px-4 py-3 font-medium">{h}</th>
                ))}
              </tr></thead>
              <tbody>
                {data.map((item) => (
                  <tr key={item.id} className="border-b border-white/5 last:border-0 hover:bg-white/2">
                    <td className="px-4 py-3">
                      <p className="text-gray-200">{item.title_en}</p>
                      <p className="text-gray-600 text-xs">{item.title_th}</p>
                    </td>
                    <td className="px-4 py-3 text-gray-400">{item.organization}</td>
                    <td className="px-4 py-3 text-gray-400 text-xs whitespace-nowrap">{item.period_start} — {item.period_end ?? "ปัจจุบัน"}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1 justify-end">
                        <button onClick={() => { setEditing(item); setIsNew(false); }} className="p-1.5 text-gray-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors"><Pencil size={14} /></button>
                        <button onClick={() => del(item.id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {data.length === 0 && <p className="text-center text-gray-500 text-sm py-6">ยังไม่มีข้อมูล</p>}
          </div>
        </div>
      ))}
    </div>
  );
}
