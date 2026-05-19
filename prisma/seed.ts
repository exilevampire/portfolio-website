import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Admin user
  const hash = await bcrypt.hash("admin1234", 12);
  await prisma.user.upsert({
    where: { email: "admin@portfolio.dev" },
    update: {},
    create: { email: "admin@portfolio.dev", password_hash: hash, role: "admin" },
  });

  // About
  await prisma.about.upsert({
    where: { id: 1 },
    update: {},
    create: {
      name_th: "ชื่อ-นามสกุล",
      name_en: "Your Name",
      title_th: "นักพัฒนาเว็บไซต์",
      title_en: "Full-Stack Web Developer",
      bio_th: "ยินดีต้อนรับสู่พอร์ตโฟลิโอของฉัน",
      bio_en: "Welcome to my portfolio",
      location: "Bangkok, Thailand",
      email_contact: "hello@example.com",
    },
  });

  // Skills
  const skills = [
    { name: "React", category: "frontend", level: 85, sort_order: 1 },
    { name: "Next.js", category: "frontend", level: 80, sort_order: 2 },
    { name: "TypeScript", category: "frontend", level: 75, sort_order: 3 },
    { name: "Node.js", category: "backend", level: 80, sort_order: 1 },
    { name: "MySQL", category: "backend", level: 75, sort_order: 2 },
    { name: "Git", category: "tools", level: 85, sort_order: 1 },
    { name: "Docker", category: "tools", level: 60, sort_order: 2 },
  ];
  for (const s of skills) {
    await prisma.skill.create({ data: s });
  }

  // Projects
  const proj = await prisma.project.create({
    data: {
      title_th: "พอร์ตโฟลิโอส่วนตัว",
      title_en: "Personal Portfolio",
      desc_th: "เว็บไซต์พอร์ตโฟลิโอสร้างด้วย Next.js และ MySQL",
      desc_en: "Portfolio website built with Next.js and MySQL",
      year: 2025,
      is_featured: true,
      status: "published",
    },
  });
  await prisma.projectTag.createMany({
    data: [
      { project_id: proj.id, tag: "Next.js" },
      { project_id: proj.id, tag: "MySQL" },
      { project_id: proj.id, tag: "TypeScript" },
    ],
  });

  // Resume items
  await prisma.resumeItem.createMany({
    data: [
      {
        type: "experience",
        title_th: "นักพัฒนาเว็บ",
        title_en: "Web Developer",
        organization: "Example Company",
        period_start: 2022,
        period_end: null,
        description_th: "พัฒนาเว็บแอปพลิเคชั่นด้วย React และ Node.js",
        description_en: "Developed web applications using React and Node.js",
        sort_order: 1,
      },
      {
        type: "education",
        title_th: "วิศวกรรมคอมพิวเตอร์",
        title_en: "Computer Engineering",
        organization: "University Name",
        period_start: 2018,
        period_end: 2022,
        description_th: "ปริญญาตรี สาขาวิศวกรรมคอมพิวเตอร์",
        description_en: "Bachelor's Degree in Computer Engineering",
        sort_order: 1,
      },
    ],
  });

  console.log("Seed completed. Admin: admin@portfolio.dev / admin1234");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
