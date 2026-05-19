"use client";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Plus, Pencil, Trash2, X, Save } from "lucide-react";
import { SkillData } from "@/types";

const CATEGORIES = ["frontend", "backend", "tools"];
const DEFAULT: Partial<SkillData> = { name: "", category: "frontend", level: 50, sort_order: 0, is_visible: true };

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<SkillData[]>([]);
  const [editing, setEditing] = useState<Partial<SkillData> | null>(null);
  const [isNew, setIsNew] = useState(false);

  const load = () => fetch("/api/skills?admin=1").then((r) => r.json()).then(setSkills);
  useEffect(() => { load(); }, []);

  const save = async () => {
    if (!editing) return;
    const method = isNew ? "POST" : "PUT";
    const url = isNew ? "/api/skills" : `/api/skills/${editing.id}`;
    const res = await fetch(url, { method, headers: { "Content-Type": "application/json" }, body: JSON.stringify(editing) });
    if (res.ok) { toast.success("บันทึกสำเร็จ"); setEditing(null); load(); }
    else toast.error("เกิดข้อผิดพลาด");
  };

  const del = async (id: number) => {
    if (!confirm("ลบ skill นี้?")) return;
    await fetch(`/api/skills/${id}`, { method: "DELETE" });
    toast.success("ลบแล้ว");
    load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Skills</h1>
          <p className="text-gray-500 text-sm">จัดการทักษะและความสามารถ</p>
        </div>
        <Button onClick={() => { setEditing({ ...DEFAULT }); setIsNew(true); }}>
          <Plus size={16} /> เพิ่ม Skill
        </Button>
      </div>

      {/* Form */}
      {editing && (
        <div className="mb-6 bg-white/3 border border-indigo-500/20 rounded-xl p-5">
          <h3 className="text-sm font-semibold text-indigo-400 mb-4">{isNew ? "เพิ่ม Skill ใหม่" : "แก้ไข Skill"}</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="label">ชื่อ Skill</label>
              <input className="input" value={editing.name ?? ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} placeholder="เช่น React" />
            </div>
            <div>
              <label className="label">Category</label>
              <select className="input" value={editing.category ?? "frontend"} onChange={(e) => setEditing({ ...editing, category: e.target.value })}>
                {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Level (0-100): {editing.level}</label>
              <input type="range" min={0} max={100} className="w-full" value={editing.level ?? 50} onChange={(e) => setEditing({ ...editing, level: Number(e.target.value) })} />
            </div>
            <div>
              <label className="label">Icon URL</label>
              <input className="input" value={editing.icon_url ?? ""} onChange={(e) => setEditing({ ...editing, icon_url: e.target.value })} placeholder="https://..." />
            </div>
            <div>
              <label className="label">Sort Order</label>
              <input type="number" className="input" value={editing.sort_order ?? 0} onChange={(e) => setEditing({ ...editing, sort_order: Number(e.target.value) })} />
            </div>
          </div>
          <label className="flex items-center gap-2 mt-3 cursor-pointer">
            <input type="checkbox" checked={editing.is_visible ?? true} onChange={(e) => setEditing({ ...editing, is_visible: e.target.checked })} />
            <span className="text-sm text-gray-300">แสดงบนเว็บ</span>
          </label>
          <div className="flex gap-2 mt-4">
            <Button onClick={save}><Save size={14} /> บันทึก</Button>
            <Button variant="ghost" onClick={() => setEditing(null)}><X size={14} /> ยกเลิก</Button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="bg-white/3 border border-white/8 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5">
              {["ชื่อ", "Category", "Level", "แสดง", ""].map((h) => (
                <th key={h} className="text-left text-xs text-gray-500 px-4 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {skills.map((s) => (
              <tr key={s.id} className="border-b border-white/5 last:border-0 hover:bg-white/2">
                <td className="px-4 py-3 text-gray-200 font-medium">{s.name}</td>
                <td className="px-4 py-3 text-gray-400">{s.category}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${s.level}%` }} />
                    </div>
                    <span className="text-xs text-gray-500">{s.level}%</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${s.is_visible ? "bg-green-500/10 text-green-400" : "bg-gray-500/10 text-gray-500"}`}>
                    {s.is_visible ? "แสดง" : "ซ่อน"}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex gap-1 justify-end">
                    <button onClick={() => { setEditing(s); setIsNew(false); }} className="p-1.5 text-gray-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-md transition-colors"><Pencil size={14} /></button>
                    <button onClick={() => del(s.id)} className="p-1.5 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-md transition-colors"><Trash2 size={14} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {skills.length === 0 && <p className="text-center text-gray-500 text-sm py-8">ยังไม่มี skill</p>}
      </div>
    </div>
  );
}
