import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const about = await prisma.about.findFirst({ where: { is_active: true } });
  return NextResponse.json(about);
}

export async function PUT(req: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const existing = await prisma.about.findFirst();

  if (existing) {
    const updated = await prisma.about.update({ where: { id: existing.id }, data: body });
    return NextResponse.json(updated);
  } else {
    const created = await prisma.about.create({ data: body });
    return NextResponse.json(created);
  }
}
