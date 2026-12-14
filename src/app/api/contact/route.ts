import { NextResponse, after } from "next/server";
import nodemailer from "nodemailer";
import { promises as fs } from "fs";
import path from "path";
import os from "os";

const TARGET_EMAIL = "rahul7926963@gmail.com";
const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax/d16a7560095faf23cca6ebee410d1dad";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function dispatchEmail({
  name,
  email,
  topic,
  message,
  origin,
  referer,
}: {
  name: string;
  email: string;
  topic: string;
  message: string;
  origin: string;
  referer: string;
}) {
  // 1. Nodemailer via Gmail SMTP (when app password is configured)
  const emailUser = process.env.EMAIL_USER || process.env.email_from || TARGET_EMAIL;
  const emailPass =
    process.env.EMAIL_PASSWORD || process.env.email_password || process.env.GMAIL_APP_PASSWORD;

  if (emailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: emailUser, pass: emailPass },
      });

      await transporter.sendMail({
        from: `"Portfolio Contact - stayrahul" <${emailUser}>`,
        to: TARGET_EMAIL,
        replyTo: email,
        subject: `[Portfolio] ${topic} — from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\nMessage:\n${message}`,
        html: `
          <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #27272a; border-radius: 12px; background-color: #0b0b0c; color: #ededed;">
            <h2 style="margin: 0 0 16px 0; font-size: 18px; color: #f0b44c;">New message from your portfolio</h2>
            <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p style="margin: 4px 0;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #f0b44c;">${escapeHtml(email)}</a></p>
            <p style="margin: 4px 0 16px 0;"><strong>Topic:</strong> ${escapeHtml(topic)}</p>
            <div style="background-color: #131315; border: 1px solid #27272a; border-radius: 8px; padding: 16px; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(message)}</div>
          </div>
        `,
      });
      return;
    } catch (nmErr) {
      console.warn("Nodemailer dispatch failed, falling back to FormSubmit:", nmErr);
    }
  }

  // 2. Activated FormSubmit endpoint
  try {
    const fsRes = await fetch(FORMSUBMIT_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Origin: origin,
        Referer: referer,
      },
      body: JSON.stringify({
        name,
        email,
        _replyto: email,
        _subject: `[Portfolio] ${topic} — from ${name}`,
        topic,
        message,
      }),
      signal: AbortSignal.timeout(30000),
    });

    if (fsRes.ok) {
      const fsData = await fsRes.json().catch(() => null);
      if (fsData && (fsData.success === "true" || fsData.success === true)) {
        return;
      }
    }
  } catch (fsErr) {
    console.warn("FormSubmit background dispatch error:", fsErr);
  }

  // 3. Dev-only fallback log if offline
  if (process.env.NODE_ENV === "development") {
    try {
      const logPath = path.join(os.tmpdir(), "portfolio-v4-contact-messages.json");
      let existing: unknown[] = [];
      try {
        const raw = await fs.readFile(logPath, "utf8");
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) existing = parsed;
      } catch {
        // file does not exist yet
      }
      existing.push({
        id: Date.now(),
        createdAt: new Date().toISOString(),
        name,
        email,
        topic,
        message,
      });
      await fs.writeFile(logPath, JSON.stringify(existing, null, 2), "utf8");
    } catch {
      // ignore
    }
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const topic =
      typeof body.topic === "string" && body.topic.trim() ? body.topic.trim() : "General";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const origin = request.headers.get("origin") || "https://www.rahul.rest";
    const referer = request.headers.get("referer") || origin;

    const hasSmtp = Boolean(
      process.env.EMAIL_PASSWORD || process.env.email_password || process.env.GMAIL_APP_PASSWORD
    );

    // Only run server-side dispatch in after() when Gmail SMTP is configured;
    // otherwise the browser sends directly to FormSubmit with keepalive so Node fetch never times out.
    if (hasSmtp) {
      after(() =>
        dispatchEmail({
          name,
          email,
          topic,
          message,
          origin,
          referer,
        })
      );
    }

    return NextResponse.json({
      success: true,
      smtpConfigured: hasSmtp,
      message: `Sent! Your message is on its way to ${TARGET_EMAIL}.`,
    });
  } catch (error: unknown) {
    console.error("Contact API general failure:", error);
    const message = error instanceof Error ? error.message : "Internal server error.";
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
