import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const name = typeof data.name === "string" ? data.name.trim() : "";
    const email = typeof data.email === "string" ? data.email.trim() : "";
    const phone = typeof data.phone === "string" && data.phone.trim() ? data.phone.trim() : "Not provided";
    const country = typeof data.country === "string" && data.country.trim() ? data.country.trim() : "Not specified";
    const product = typeof data.product === "string" && data.product.trim() ? data.product.trim() : "General Wholesale Inquiry";
    const format = typeof data.format === "string" && data.format.trim() ? data.format.trim() : "Standard";
    const quantity = typeof data.quantity === "string" && data.quantity.trim() ? data.quantity.trim() : "Not specified";
    const notes = typeof data.notes === "string" && data.notes.trim() ? data.notes.trim() : "No extra notes";
    const formType = typeof data.formType === "string" && data.formType.trim() ? data.formType.trim() : "Quote Request";

    if (!name || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { success: false, message: "Name and valid Email are required." },
        { status: 400 }
      );
    }

    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT || 465);
    const secure = process.env.SMTP_SECURE !== "false";
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;
    const from = process.env.SMTP_FROM || user;
    const to = process.env.SMTP_TO || user;

    if (!host || !user || !pass || !to) {
      return NextResponse.json(
        { success: false, message: "SMTP configuration is missing on the server." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const subject = `[MSC ${formType}] ${product} - ${name}`;

    const html = `
      <div style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;background:#f7f9fa;padding:20px;color:#222;">
        <div style="max-width:600px;margin:0 auto;background:#fff;border-radius:12px;border:1px solid #e5e7eb;overflow:hidden;">
          <div style="background:#0f384e;color:#fff;padding:24px;text-align:center;">
            <h1 style="margin:0;font-size:20px;">New Wholesale Inquiry</h1>
          </div>
          <div style="padding:24px;">
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;font-weight:bold;width:35%;color:#555;background:#fafafa;">Product</td><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;"><strong>${escapeHtml(product)}</strong></td></tr>
              <tr><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;font-weight:bold;color:#555;background:#fafafa;">Name</td><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;">${escapeHtml(name)}</td></tr>
              <tr><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;font-weight:bold;color:#555;background:#fafafa;">Email</td><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;"><a href="mailto:${escapeHtml(email)}">${escapeHtml(email)}</a></td></tr>
              <tr><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;font-weight:bold;color:#555;background:#fafafa;">Phone / WhatsApp</td><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;">${escapeHtml(phone)}</td></tr>
              <tr><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;font-weight:bold;color:#555;background:#fafafa;">Country</td><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;">${escapeHtml(country)}</td></tr>
              <tr><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;font-weight:bold;color:#555;background:#fafafa;">Format / Packaging</td><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;">${escapeHtml(format)}</td></tr>
              <tr><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;font-weight:bold;color:#555;background:#fafafa;">Quantity</td><td style="padding:10px 12px;border-bottom:1px solid #f0f0f0;">${escapeHtml(quantity)}</td></tr>
            </table>
            <div style="margin-top:20px;padding:15px;background:#faf8f3;border-left:4px solid #d8be74;border-radius:4px;font-size:14px;">
              <strong>Message / Notes:</strong><br/>
              ${escapeHtml(notes).replace(/\n/g, "<br/>")}
            </div>
          </div>
          <div style="padding:16px;text-align:center;font-size:12px;color:#888;background:#f9f9f9;">
            Sent from moroccanskincare.com contact form
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from,
      to,
      replyTo: `${name.replace(/[\r\n]/g, "")} <${email}>`,
      subject,
      html,
    });

    return NextResponse.json({ success: true, message: "Inquiry received successfully." });
  } catch (err) {
    console.error("[api/contact] SMTP send error:", err);
    return NextResponse.json(
      { success: false, message: "Server mail delivery failed." },
      { status: 500 }
    );
  }
}
