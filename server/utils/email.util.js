// utils/email.util.js
// Nodemailer + branded dark-theme HTML templates.
// Sends: OTP, welcome, purchase receipt, low-credit warning.

import nodemailer from "nodemailer";

// ────────────────────────────────────────────────────────────────────────────
// SMTP Transporter
// ────────────────────────────────────────────────────────────────────────────
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === "true",
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// ────────────────────────────────────────────────────────────────────────────
// Brand Theme — kept in sync with the client dark theme
// ────────────────────────────────────────────────────────────────────────────
const BRAND = {
  name: "Visionary AI",
  tagline: "Where Imagination Becomes Image.",
  bg: "#08070D",
  surface: "#171225",
  border: "#2A2140",
  text: "#F5F3FF",
  muted: "#A89FBC",
  violet: "#A855F7",
  cyan: "#22D3EE",
  magenta: "#EC4899",
  website: process.env.CLIENT_URL || "http://localhost:5173",
};

// ────────────────────────────────────────────────────────────────────────────
// Master HTML Wrapper — every email is rendered inside this dark template
// ────────────────────────────────────────────────────────────────────────────
const wrapTemplate = ({ title, bodyHtml }) => `
<!DOCTYPE html>
<html>
  <head>
    <meta charset="utf-8" />
    <title>${title}</title>
  </head>
  <body style="margin:0;padding:0;background:${BRAND.bg};font-family:'Segoe UI', Arial, sans-serif;color:${BRAND.text};">
    <table width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.bg};padding:40px 16px;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="background:${BRAND.surface};border:1px solid ${BRAND.border};border-radius:16px;overflow:hidden;max-width:600px;width:100%;">

            <!-- HEADER -->
            <tr>
              <td style="padding:32px;text-align:center;background:linear-gradient(135deg, ${BRAND.violet} 0%, ${BRAND.magenta} 50%, ${BRAND.cyan} 100%);">
                <h1 style="margin:0;color:#fff;font-size:28px;letter-spacing:1px;">${BRAND.name}</h1>
                <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:13px;">${BRAND.tagline}</p>
              </td>
            </tr>

            <!-- BODY -->
            <tr>
              <td style="padding:36px 32px;color:${BRAND.text};font-size:15px;line-height:1.6;">
                ${bodyHtml}
              </td>
            </tr>

            <!-- FOOTER -->
            <tr>
              <td style="padding:24px 32px;border-top:1px solid ${BRAND.border};text-align:center;">
                <p style="margin:0;color:${BRAND.muted};font-size:12px;">
                  © ${new Date().getFullYear()} ${BRAND.name}. All rights reserved.<br/>
                  <a href="${BRAND.website}" style="color:${BRAND.violet};text-decoration:none;">${BRAND.website}</a>
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>
`;

// ────────────────────────────────────────────────────────────────────────────
// Generic send helper
// ────────────────────────────────────────────────────────────────────────────
const sendMail = async ({ to, subject, html }) => {
  const info = await transporter.sendMail({
    from: `"${process.env.EMAIL_FROM_NAME || BRAND.name}" <${process.env.EMAIL_FROM_ADDRESS}>`,
    to,
    subject,
    html,
  });
  console.log(`📧 Email sent to ${to} — messageId: ${info.messageId}`);
  return info;
};

// ────────────────────────────────────────────────────────────────────────────
// 1) OTP — Forgot password
// ────────────────────────────────────────────────────────────────────────────
export const sendOTPEmail = async (to, name, otp) => {
  const body = `
    <h2 style="margin:0 0 16px;color:${BRAND.text};">Hi ${name},</h2>
    <p style="margin:0 0 20px;color:${BRAND.muted};">
      We received a request to reset the password for your ${BRAND.name} account.
      Use the OTP below to continue. This code expires in <strong style="color:${BRAND.cyan};">10 minutes</strong>.
    </p>
    <div style="text-align:center;margin:32px 0;">
      <div style="display:inline-block;padding:18px 36px;background:${BRAND.bg};border:1px solid ${BRAND.violet};border-radius:12px;font-size:32px;letter-spacing:10px;color:${BRAND.violet};font-weight:700;">
        ${otp}
      </div>
    </div>
    <p style="margin:0;color:${BRAND.muted};font-size:13px;">
      If you didn't request this, you can safely ignore this email.
    </p>
  `;

  return sendMail({
    to,
    subject: `Your ${BRAND.name} password reset code`,
    html: wrapTemplate({ title: "Password Reset OTP", bodyHtml: body }),
  });
};

// ────────────────────────────────────────────────────────────────────────────
// 2) Welcome email
// ────────────────────────────────────────────────────────────────────────────
export const sendWelcomeEmail = async (to, name, bonusCredits) => {
  const body = `
    <h2 style="margin:0 0 16px;color:${BRAND.text};">Welcome, ${name} ✨</h2>
    <p style="margin:0 0 16px;color:${BRAND.muted};">
      Your imagination just got an upgrade. You've joined ${BRAND.name} — the studio
      where a single sentence can become a stunning image.
    </p>
    <div style="background:${BRAND.bg};border:1px solid ${BRAND.border};border-radius:12px;padding:20px;margin:24px 0;text-align:center;">
      <p style="margin:0;color:${BRAND.muted};font-size:13px;">Your starting balance</p>
      <p style="margin:8px 0 0;color:${BRAND.cyan};font-size:28px;font-weight:700;">${bonusCredits} credits</p>
    </div>
    <p style="margin:0 0 24px;color:${BRAND.muted};">
      Head over to your dashboard and create your first masterpiece.
    </p>
    <div style="text-align:center;">
      <a href="${BRAND.website}/generate" style="display:inline-block;padding:14px 32px;background:linear-gradient(135deg, ${BRAND.violet}, ${BRAND.magenta});color:#fff;text-decoration:none;border-radius:10px;font-weight:600;">
        Start Creating →
      </a>
    </div>
  `;

  return sendMail({
    to,
    subject: `Welcome to ${BRAND.name}`,
    html: wrapTemplate({ title: "Welcome", bodyHtml: body }),
  });
};

// ────────────────────────────────────────────────────────────────────────────
// 3) Purchase receipt
// ────────────────────────────────────────────────────────────────────────────
export const sendPurchaseReceiptEmail = async (
  to,
  name,
  { packageName, credits, amount, currency = "USD", paymentId },
) => {
  const body = `
    <h2 style="margin:0 0 16px;color:${BRAND.text};">Thank you, ${name}!</h2>
    <p style="margin:0 0 24px;color:${BRAND.muted};">
      Your credits have been added to your ${BRAND.name} account. Here's your receipt:
    </p>
    <table width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.bg};border:1px solid ${BRAND.border};border-radius:12px;overflow:hidden;">
      <tr>
        <td style="padding:14px 20px;border-bottom:1px solid ${BRAND.border};color:${BRAND.muted};">Package</td>
        <td style="padding:14px 20px;border-bottom:1px solid ${BRAND.border};color:${BRAND.text};text-align:right;font-weight:600;">${packageName}</td>
      </tr>
      <tr>
        <td style="padding:14px 20px;border-bottom:1px solid ${BRAND.border};color:${BRAND.muted};">Credits Added</td>
        <td style="padding:14px 20px;border-bottom:1px solid ${BRAND.border};color:${BRAND.cyan};text-align:right;font-weight:600;">+${credits}</td>
      </tr>
      <tr>
        <td style="padding:14px 20px;border-bottom:1px solid ${BRAND.border};color:${BRAND.muted};">Amount Paid</td>
        <td style="padding:14px 20px;border-bottom:1px solid ${BRAND.border};color:${BRAND.text};text-align:right;font-weight:600;">${currency} ${amount.toFixed(2)}</td>
      </tr>
      <tr>
        <td style="padding:14px 20px;color:${BRAND.muted};">Payment ID</td>
        <td style="padding:14px 20px;color:${BRAND.text};text-align:right;font-size:12px;">${paymentId}</td>
      </tr>
    </table>
    <p style="margin:24px 0 0;color:${BRAND.muted};font-size:13px;">
      Need help with this purchase? Just reply to this email.
    </p>
  `;

  return sendMail({
    to,
    subject: `Receipt — ${packageName} pack on ${BRAND.name}`,
    html: wrapTemplate({ title: "Purchase Receipt", bodyHtml: body }),
  });
};

// ────────────────────────────────────────────────────────────────────────────
// 4) Low credit warning
// ────────────────────────────────────────────────────────────────────────────
export const sendLowCreditEmail = async (to, name, balance) => {
  const body = `
    <h2 style="margin:0 0 16px;color:${BRAND.text};">Heads up, ${name}</h2>
    <p style="margin:0 0 16px;color:${BRAND.muted};">
      Your ${BRAND.name} credit balance is running low.
    </p>
    <div style="background:${BRAND.bg};border:1px solid ${BRAND.magenta};border-radius:12px;padding:20px;margin:24px 0;text-align:center;">
      <p style="margin:0;color:${BRAND.muted};font-size:13px;">Current balance</p>
      <p style="margin:8px 0 0;color:${BRAND.magenta};font-size:28px;font-weight:700;">${balance} credits</p>
    </div>
    <p style="margin:0 0 24px;color:${BRAND.muted};">
      Top up now to keep creating without interruption.
    </p>
    <div style="text-align:center;">
      <a href="${BRAND.website}/pricing" style="display:inline-block;padding:14px 32px;background:linear-gradient(135deg, ${BRAND.violet}, ${BRAND.cyan});color:#fff;text-decoration:none;border-radius:10px;font-weight:600;">
        Buy Credits →
      </a>
    </div>
  `;

  return sendMail({
    to,
    subject: `Your ${BRAND.name} credits are running low`,
    html: wrapTemplate({ title: "Low Credits", bodyHtml: body }),
  });
};

export default {
  sendOTPEmail,
  sendWelcomeEmail,
  sendPurchaseReceiptEmail,
  sendLowCreditEmail,
};
