import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendContactEmail } from "@/lib/mailer";
import { z } from "zod";

const schema = z.object({
  sender_name: z.string().min(1).max(100),
  sender_email: z.string().email().max(255),
  project_type: z.string().max(100).optional(),
  message: z.string().min(1).max(5000),
});

export async function POST(req: NextRequest) {
  const body = await req.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
  }

  const ip = req.headers.get("x-forwarded-for") ?? req.headers.get("x-real-ip") ?? null;

  const msg = await prisma.contactMessage.create({
    data: { ...parsed.data, ip_address: ip },
  });

  try {
    await sendContactEmail({
      senderName: parsed.data.sender_name,
      senderEmail: parsed.data.sender_email,
      projectType: parsed.data.project_type,
      message: parsed.data.message,
    });
  } catch {
    // Email notification failure is non-critical
  }

  return NextResponse.json({ ok: true, id: msg.id }, { status: 201 });
}
