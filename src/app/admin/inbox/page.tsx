"use client";
import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import { ContactMessage } from "@/types";
import { Mail, MailOpen, Trash2, Calendar, User } from "lucide-react";

export default function AdminInboxPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  const load = () => fetch("/api/messages").then((r) => r.json()).then(setMessages);
  useEffect(() => { load(); }, []);

  const markRead = async (id: number, is_read: boolean) => {
    await fetch(`/api/messages/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ is_read }) });
    load();
  };

  const del = async (id: number) => {
    if (!confirm("ลบข้อความนี้?")) return;
    await fetch(`/api/messages/${id}`, { method: "DELETE" });
    if (selected?.id === id) setSelected(null);
    toast.success("ลบแล้ว");
    load();
  };

  const open = (msg: ContactMessage) => {
    setSelected(msg);
    if (!msg.is_read) markRead(msg.id, true);
  };

  const unread = messages.filter((m) => !m.is_read).length;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white mb-1">Inbox</h1>
        <p className="text-gray-500 text-sm">
          ข้อความทั้งหมด {messages.length} ฉบับ
          {unread > 0 && <span className="ml-2 text-amber-400">({unread} ยังไม่ได้อ่าน)</span>}
        </p>
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        {/* List */}
        <div className="lg:col-span-2 space-y-2">
          {messages.map((msg) => (
            <button
              key={msg.id}
              onClick={() => open(msg)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selected?.id === msg.id
                  ? "border-indigo-500/40 bg-indigo-500/10"
                  : "border-white/8 bg-white/3 hover:border-white/15 hover:bg-white/5"
              }`}
            >
              <div className="flex items-start gap-2">
                <div className="mt-0.5 flex-shrink-0">
                  {msg.is_read
                    ? <MailOpen size={15} className="text-gray-500" />
                    : <Mail size={15} className="text-indigo-400" />
                  }
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <p className={`text-sm font-medium truncate ${msg.is_read ? "text-gray-400" : "text-white"}`}>
                      {msg.sender_name}
                    </p>
                    {!msg.is_read && <span className="w-2 h-2 rounded-full bg-indigo-400 flex-shrink-0" />}
                  </div>
                  <p className="text-xs text-gray-500 truncate">{msg.sender_email}</p>
                  <p className="text-xs text-gray-600 truncate mt-1">{msg.message}</p>
                </div>
              </div>
            </button>
          ))}
          {messages.length === 0 && (
            <div className="text-center py-12 text-gray-500 text-sm">ไม่มีข้อความ</div>
          )}
        </div>

        {/* Detail */}
        <div className="lg:col-span-3">
          {selected ? (
            <div className="bg-white/3 border border-white/8 rounded-xl p-6">
              <div className="flex items-start justify-between mb-5">
                <div>
                  <h3 className="font-semibold text-white text-lg">{selected.sender_name}</h3>
                  <p className="text-indigo-400 text-sm">{selected.sender_email}</p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => markRead(selected.id, !selected.is_read)}
                    className="p-2 text-gray-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
                    title={selected.is_read ? "Mark unread" : "Mark read"}
                  >
                    {selected.is_read ? <Mail size={16} /> : <MailOpen size={16} />}
                  </button>
                  <button
                    onClick={() => del(selected.id)}
                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>

              <div className="space-y-3 text-sm text-gray-400 mb-5">
                {selected.project_type && (
                  <div className="flex items-center gap-2">
                    <User size={14} className="text-gray-600" />
                    ประเภทงาน: <span className="text-gray-300">{selected.project_type}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-gray-600" />
                  {new Date(selected.created_at).toLocaleString("th-TH")}
                </div>
              </div>

              <div className="bg-white/3 rounded-lg p-4 border border-white/5">
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">{selected.message}</p>
              </div>

              <div className="mt-4">
                <a
                  href={`mailto:${selected.sender_email}?subject=Re: Portfolio Contact`}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 text-sm rounded-lg border border-indigo-500/20 transition-colors"
                >
                  <Mail size={14} /> ตอบกลับทาง Email
                </a>
              </div>
            </div>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-600 text-sm border border-white/5 rounded-xl">
              เลือกข้อความเพื่อดูรายละเอียด
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
