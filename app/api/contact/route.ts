import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, insuranceType, bestTime, message } = body;

    if (!fullName || !email || !phone || !insuranceType) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const htmlBody = `
      <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f0f7ff; padding: 20px; border-radius: 12px;">
        <div style="background: #0a2463; padding: 24px 28px; border-radius: 10px 10px 0 0; text-align: center;">
          <h1 style="color: #f0a500; margin: 0; font-size: 22px; letter-spacing: -0.5px;">Dawson Insurance</h1>
          <p style="color: rgba(255,255,255,0.7); margin: 6px 0 0; font-size: 14px;">New Quote Request</p>
        </div>
        <div style="background: white; padding: 28px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 20px rgba(10,36,99,0.08);">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; color: #0a2463; width: 160px; font-size: 14px;">Full Name</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #444; font-size: 14px;">${fullName}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; color: #0a2463; font-size: 14px;">Email</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-size: 14px;"><a href="mailto:${email}" style="color: #1d6fb5;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; color: #0a2463; font-size: 14px;">Phone</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-size: 14px;"><a href="tel:${phone}" style="color: #1d6fb5;">${phone}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; color: #0a2463; font-size: 14px;">Coverage Type</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-size: 14px;">
                <span style="background: #e8f4fd; color: #0a2463; padding: 3px 10px; border-radius: 20px; font-size: 13px; font-weight: 600;">${insuranceType}</span>
              </td>
            </tr>
            ${bestTime ? `<tr>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; font-weight: 600; color: #0a2463; font-size: 14px;">Best Time to Call</td>
              <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; color: #444; font-size: 14px;">${bestTime}</td>
            </tr>` : ""}
            ${message ? `<tr>
              <td style="padding: 10px 0; font-weight: 600; color: #0a2463; font-size: 14px; vertical-align: top;">Notes</td>
              <td style="padding: 10px 0; color: #444; font-size: 14px; line-height: 1.6;">${message}</td>
            </tr>` : ""}
          </table>
          <div style="margin-top: 24px; padding: 16px; background: #f0f7ff; border-radius: 8px; text-align: center;">
            <p style="margin: 0; color: #666; font-size: 13px;">Submitted via DawsonInsurance.com · ${new Date().toLocaleString("en-US", { timeZone: "America/Denver" })} MT</p>
          </div>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: `"Dawson Insurance Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || "andybeutler95@gmail.com",
      replyTo: email,
      subject: `New Quote Request — ${insuranceType} — ${fullName}`,
      html: htmlBody,
      text: `New quote request from ${fullName}\nEmail: ${email}\nPhone: ${phone}\nCoverage: ${insuranceType}\nBest time: ${bestTime || "Not specified"}\nNotes: ${message || "None"}`,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email send error:", error);
    return NextResponse.json({ error: "Failed to send email" }, { status: 500 });
  }
}
