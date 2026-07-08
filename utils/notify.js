const nodemailer = require("nodemailer");
const twilio = require("twilio");

// ---------- EMAIL ----------
// Uses Gmail SMTP with an "App Password" (not your normal Gmail password).
// Set EMAIL_USER, EMAIL_PASS, EMAIL_TO in .env
let transporter = null;
if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
} else {
  console.warn(
    "[notify] EMAIL_USER/EMAIL_PASS not set — email notifications are OFF."
  );
}

async function sendEmailNotification(inquiry) {
  if (!transporter) return;
  try {
    await transporter.sendMail({
      from: `"Bramhakrupa Infra Website" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_TO || process.env.EMAIL_USER,
      subject: `New Inquiry: ${inquiry.name} — ${inquiry.material}`,
      text: buildMessageText(inquiry),
      html: buildMessageHtml(inquiry),
    });
    console.log("[notify] Email sent for inquiry", inquiry._id.toString());
  } catch (err) {
    console.error("[notify] Email failed:", err.message);
  }
}

// ---------- WHATSAPP (via Twilio) ----------
// Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_WHATSAPP_FROM,
// TWILIO_WHATSAPP_TO in .env
// TWILIO_WHATSAPP_TO can be a comma-separated list to notify both
// Abhijit and Harshwardhan, e.g:
//   TWILIO_WHATSAPP_TO=whatsapp:+919561122621,whatsapp:+919561122620
let twilioClient = null;
if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
  twilioClient = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  );
} else {
  console.warn(
    "[notify] TWILIO_ACCOUNT_SID/TWILIO_AUTH_TOKEN not set — WhatsApp notifications are OFF."
  );
}

async function sendWhatsAppNotification(inquiry) {
  if (!twilioClient) return;
  const from = process.env.TWILIO_WHATSAPP_FROM; // e.g. "whatsapp:+14155238886" (Twilio sandbox number)
  const toList = (process.env.TWILIO_WHATSAPP_TO || "")
    .split(",")
    .map((n) => n.trim())
    .filter(Boolean);

  if (!from || toList.length === 0) {
    console.warn(
      "[notify] TWILIO_WHATSAPP_FROM/TWILIO_WHATSAPP_TO missing — skipping WhatsApp send."
    );
    return;
  }

  const body = buildMessageText(inquiry);

  await Promise.all(
    toList.map(async (to) => {
      try {
        await twilioClient.messages.create({ from, to, body });
        console.log(`[notify] WhatsApp sent to ${to}`);
      } catch (err) {
        console.error(`[notify] WhatsApp failed for ${to}:`, err.message);
      }
    })
  );
}

// ---------- shared message builders ----------
function buildMessageText(inquiry) {
  return [
    "New website inquiry — Bramhakrupa Infra LLP",
    `Name: ${inquiry.name}`,
    `Phone: ${inquiry.phone}`,
    inquiry.email ? `Email: ${inquiry.email}` : null,
    `Material: ${inquiry.material}`,
    inquiry.quantity ? `Quantity: ${inquiry.quantity}` : null,
    inquiry.location ? `Location: ${inquiry.location}` : null,
    inquiry.message ? `Message: ${inquiry.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

function buildMessageHtml(inquiry) {
  const rows = [
    ["Name", inquiry.name],
    ["Phone", inquiry.phone],
    ["Email", inquiry.email],
    ["Material", inquiry.material],
    ["Quantity", inquiry.quantity],
    ["Location", inquiry.location],
    ["Message", inquiry.message],
  ].filter(([, v]) => Boolean(v));

  const rowsHtml = rows
    .map(
      ([label, value]) =>
        `<tr><td style="padding:4px 12px;color:#8a6d1f;font-weight:bold;">${label}</td><td style="padding:4px 12px;">${value}</td></tr>`
    )
    .join("");

  return `
    <div style="font-family:sans-serif;background:#0d0c0b;color:#f3ede2;padding:24px;">
      <h2 style="color:#c9a24b;margin-bottom:16px;">New Website Inquiry</h2>
      <table>${rowsHtml}</table>
    </div>
  `;
}

module.exports = { sendEmailNotification, sendWhatsAppNotification };
