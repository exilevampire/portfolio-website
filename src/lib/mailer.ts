import nodemailer from "nodemailer";

export async function sendContactEmail(data: {
  senderName: string;
  senderEmail: string;
  projectType?: string;
  message: string;
}) {
  const transporter = nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT),
    secure: false,
    auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS },
  });

  await transporter.sendMail({
    from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_TO,
    subject: `[Portfolio] ข้อความจาก ${data.senderName}`,
    html: `
      <h2>ข้อความใหม่จากพอร์ตโฟลิโอ</h2>
      <p><strong>ชื่อ:</strong> ${data.senderName}</p>
      <p><strong>อีเมล:</strong> ${data.senderEmail}</p>
      <p><strong>ประเภทงาน:</strong> ${data.projectType || "-"}</p>
      <hr/>
      <p>${data.message.replace(/\n/g, "<br/>")}</p>
    `,
  });
}
