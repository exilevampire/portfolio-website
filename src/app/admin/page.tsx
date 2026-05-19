import { prisma } from "@/lib/prisma";
import { Inbox, FolderOpen, Zap, User } from "lucide-react";

export default async function AdminDashboard() {
  const [aboutCount, skillsCount, projectsCount, unreadMessages] = await Promise.all([
    prisma.about.count(),
    prisma.skill.count(),
    prisma.project.count(),
    prisma.contactMessage.count({ where: { is_read: false } }),
  ]);

  const recentProjects = await prisma.project.findMany({
    take: 5,
    orderBy: { created_at: "desc" },
    include: { tags: { take: 2 } },
  });

  const stats = [
    { label: "About Section", value: aboutCount > 0 ? "ตั้งค่าแล้ว" : "ยังไม่ตั้งค่า", icon: User, color: "indigo" },
    { label: "Skills", value: skillsCount, icon: Zap, color: "purple" },
    { label: "Projects", value: projectsCount, icon: FolderOpen, color: "blue" },
    { label: "Unread Messages", value: unreadMessages, icon: Inbox, color: "amber" },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-1">Dashboard</h1>
      <p className="text-gray-500 text-sm mb-8">ภาพรวมของพอร์ตโฟลิโอ</p>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {stats.map((s) => (
          <div key={s.label} className="bg-white/3 border border-white/8 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <s.icon size={18} className="text-indigo-400" />
            </div>
            <p className="text-2xl font-bold text-white">{s.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Recent projects */}
      <div>
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-4">
          โปรเจกต์ล่าสุด
        </h2>
        <div className="bg-white/3 border border-white/8 rounded-xl overflow-hidden">
          {recentProjects.length === 0 ? (
            <p className="text-gray-500 text-sm p-6">ยังไม่มีโปรเจกต์</p>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-white/5">
                  <th className="text-left text-xs text-gray-500 px-4 py-3 font-medium">ชื่อโปรเจกต์</th>
                  <th className="text-left text-xs text-gray-500 px-4 py-3 font-medium hidden sm:table-cell">Tags</th>
                  <th className="text-left text-xs text-gray-500 px-4 py-3 font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {recentProjects.map((p) => (
                  <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/2">
                    <td className="px-4 py-3">
                      <p className="text-gray-200 font-medium truncate max-w-[200px]">{p.title_en}</p>
                      <p className="text-gray-600 text-xs">{p.title_th}</p>
                    </td>
                    <td className="px-4 py-3 hidden sm:table-cell">
                      <div className="flex gap-1">
                        {p.tags.map((t) => (
                          <span key={t.id} className="text-xs px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400">
                            {t.tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${p.status === "published" ? "bg-green-500/10 text-green-400" : "bg-gray-500/10 text-gray-400"}`}>
                        {p.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {unreadMessages > 0 && (
        <div className="mt-4 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
          <p className="text-amber-400 text-sm">
            มีข้อความใหม่ <strong>{unreadMessages}</strong> ฉบับที่ยังไม่ได้อ่าน —{" "}
            <a href="/admin/inbox" className="underline hover:text-amber-300">ดู Inbox</a>
          </p>
        </div>
      )}
    </div>
  );
}
