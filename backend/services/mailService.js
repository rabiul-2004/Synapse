require("dotenv").config();

const BREVO_API_KEY = process.env.BREVO_API_KEY;
const BREVO_SENDER_EMAIL = process.env.BREVO_SENDER_EMAIL;
const BREVO_SENDER_NAME = process.env.BREVO_SENDER_NAME || "Synapse";
const CONTACT_RECEIVER = process.env.CONTACT_RECEIVER;

const BREVO_API_URL = "https://api.brevo.com/v3/smtp/email";
const REQUEST_TIMEOUT = 10000; // 10 seconds

function adminTemplate({ name, email, message }) {
  return `
  <div style="font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, sans-serif; padding: 24px; background:#F6F0E4; border-radius:8px; border:2px solid #1F1D2B; max-width:600px; margin:auto;">
    <div style="background:#1F1D2B; color:#F6F0E4; padding:16px; border-radius:6px; margin:-24px -24px 24px -24px; border-bottom:2px solid #1F1D2B;">
      <h2 style="margin:0; font-family: 'Young Serif', Georgia, serif; font-weight:400; font-size:20px;">📩 New Contact Form Submission</h2>
    </div>
    <p style="margin:0 0 12px 0; color:#1F1D2B;"><strong>Name:</strong> ${name}</p>
    <p style="margin:0 0 12px 0; color:#1F1D2B;"><strong>Email:</strong> ${email}</p>
    <div style="margin-top:16px; padding:16px; background:#FDF8F0; border-left:4px solid #2F55D4; border-radius:4px; border:2px solid #1F1D2B;">
      ${message}
    </div>
    <p style="font-size:12px; color:#3a384a; text-align:center; margin-top:20px;">Sent from Synapse Contact Form</p>
  </div>`;
}

function userTemplate({ name, message }) {
  return `
  <div style="font-family: 'Instrument Sans', -apple-system, BlinkMacSystemFont, sans-serif; padding: 24px; background:#F6F0E4; border-radius:8px; border:2px solid #1F1D2B; max-width:600px; margin:auto;">
    <div style="background:#9ED0B0; color:#1F1D2B; padding:16px; border-radius:6px; margin:-24px -24px 24px -24px; border-bottom:2px solid #1F1D2B;">
      <h2 style="margin:0; font-family: 'Young Serif', Georgia, serif; font-weight:400; font-size:20px;">Thanks for reaching out, ${name}!</h2>
    </div>
    <p style="margin:0 0 16px 0; color:#1F1D2B;">We've received your message and will get back to you as soon as possible.</p>
    <h3 style="margin:0 0 12px 0; color:#1F1D2B; font-family: 'Young Serif', Georgia, serif; font-weight:400;">Your Message:</h3>
    <div style="margin-top:12px; padding:16px; background:#FDF8F0; border-left:4px solid #2F55D4; border-radius:4px; border:2px solid #1F1D2B;">
      ${message}
    </div>
    <p style="font-size:12px; color:#3a384a; text-align:center; margin-top:20px;">This is an automated confirmation from <strong>Synapse</strong>.</p>
  </div>`;
}

async function sendViaBrevo({ to, subject, htmlContent, senderName, senderEmail }) {
  if (!BREVO_API_KEY) {
    console.warn("[Brevo] API key not configured — skipping email send");
    return { success: false, reason: "BREVO_API_KEY not set" };
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);

  try {
    const response = await fetch(BREVO_API_URL, {
      method: "POST",
      headers: {
        "api-key": BREVO_API_KEY,
        "content-type": "application/json",
        "accept": "application/json",
      },
      body: JSON.stringify({
        sender: { name: senderName, email: senderEmail },
        to: [{ email: to }],
        subject,
        htmlContent,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      const errorText = await response.text().catch(() => "unknown error");
      console.error(`[Brevo] Email failed: ${response.status} ${response.statusText} — ${errorText.slice(0, 200)}`);
      return { success: false, reason: `${response.status} ${response.statusText}` };
    }

    const data = await response.json().catch(() => ({}));
    return { success: true, messageId: data.messageId };
  } catch (err) {
    clearTimeout(timeoutId);
    if (err.name === "AbortError") {
      console.error("[Brevo] Request timed out after 10s");
      return { success: false, reason: "timeout" };
    }
    console.error("[Brevo] Network error:", err.message);
    return { success: false, reason: "network_error" };
  }
}

async function sendContactEmails({ name, email, message }) {
  const senderName = BREVO_SENDER_NAME;
  const senderEmail = BREVO_SENDER_EMAIL;

  // Send both emails concurrently
  const [adminResult, userResult] = await Promise.all([
    sendViaBrevo({
      to: CONTACT_RECEIVER,
      subject: "📩 New Contact Form Submission",
      htmlContent: adminTemplate({ name, email, message }),
      senderName,
      senderEmail,
    }),
    sendViaBrevo({
      to: email,
      subject: "Thanks for contacting Synapse!",
      htmlContent: userTemplate({ name, message }),
      senderName,
      senderEmail,
    }),
  ]);

  // Log results (no secrets)
  if (adminResult.success) {
    console.log(`[Brevo] Admin email sent: ${adminResult.messageId || "ok"}`);
  } else {
    console.error(`[Brevo] Admin email failed: ${adminResult.reason}`);
  }

  if (userResult.success) {
    console.log(`[Brevo] User confirmation sent: ${userResult.messageId || "ok"}`);
  } else {
    console.error(`[Brevo] User email failed: ${userResult.reason}`);
  }

  return { admin: adminResult, user: userResult };
}

module.exports = { sendContactEmails };