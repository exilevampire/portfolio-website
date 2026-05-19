import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminNav } from "@/components/admin/AdminNav";
import { AdminSessionProvider } from "@/components/admin/AdminSessionProvider";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  return (
    <AdminSessionProvider session={session}>
      <div className="min-h-screen bg-gray-950 flex">
        <AdminNav />
        <main className="flex-1 p-6 md:p-8 overflow-auto">{children}</main>
      </div>
    </AdminSessionProvider>
  );
}
