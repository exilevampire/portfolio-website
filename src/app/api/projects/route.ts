import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const adminMode = searchParams.get("admin") === "1";
  const session = await getServerSession(authOptions);

  const where = adminMode && session ? {} : { status: "published" };

  const projects = await prisma.project.findMany({
    where,
    include: { tags: true },
    orderBy: [{ is_featured: "desc" }, { sort_order: "asc" }, { created_at: "desc" }],
  });
  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const { tags, ...projectData } = body;

  const project = await prisma.project.create({
    data: {
      ...projectData,
      tags: tags?.length
        ? { create: (tags as string[]).map((tag: string) => ({ tag })) }
        : undefined,
    },
    include: { tags: true },
  });
  return NextResponse.json(project, { status: 201 });
}
