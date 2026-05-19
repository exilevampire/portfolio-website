"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  User,
  Zap,
  FolderOpen,
  FileText,
  Inbox,
  LogOut,
  ExternalLink,
} from "lucide-react";

const links = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/about", label: "About Me", icon: User },
  { href: "/admin/skills", label: "Skills", icon: Zap },
  { href: "/admin/projects", label: "Projects", icon: FolderOpen },
  { href: "/admin/resume", label: "Resume", icon: FileText },
  { href: "/admin/inbox", label: "Inbox", icon: Inbox },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <aside className="w-56 flex-shrink-0 bg-gray-900/50 border-r border-white/5 flex flex-col h-screen sticky top-0">
      <div className="px-4 py-5 border-b border-white/5">
        <p className="text-sm font-bold text-white">Admin Panel</p>
        <p className="text-xs text-gray-500 mt-0.5">Portfolio Management</p>
      </div>

      <nav className="flex-1 p-3 space-y-0.5">
        {links.map(({ href, label, icon: Icon }) => {
          const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-colors",
                active
                  ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/20"
                  : "text-gray-400 hover:text-gray-100 hover:bg-white/5"
              )}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-white/5 space-y-0.5">
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-gray-100 hover:bg-white/5 transition-colors"
        >
          <ExternalLink size={16} /> View Site
        </a>
        <button
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/5 transition-colors"
        >
          <LogOut size={16} /> ออกจากระบบ
        </button>
      </div>
    </aside>
  );
}
