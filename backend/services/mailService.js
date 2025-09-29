const nodemailer = require("nodemailer");
const { google } = require("googleapis");
require("dotenv").config();

const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
const CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
const REDIRECT_URI = process.env.GOOGLE_REDIRECT_URI;
const REFRESH_TOKEN = process.env.GOOGLE_REFRESH_TOKEN;
const EMAIL_USER = process.env.GOOGLE_EMAIL_USER;

const oAuth2Client = new google.auth.OAuth2(
  CLIENT_ID,
  CLIENT_SECRET,
  REDIRECT_URI
);
oAuth2Client.setCredentials({ refresh_token: REFRESH_TOKEN });

async function createTransporter() {
  const accessToken = await oAuth2Client.getAccessToken();

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      user: EMAIL_USER,
      clientId: CLIENT_ID,
      clientSecret: CLIENT_SECRET,
      refreshToken: REFRESH_TOKEN,
      accessToken: accessToken.token,
    },
  });
}

function adminTemplate({ name, email, message }) {
  return `
  <div style="font-family: Arial, sans-serif; padding: 20px; background:#f4f7fa; border-radius:10px; border:1px solid #e0e0e0; max-width:600px; margin:auto;">
    <h2 style="color:#2c3e50; text-align:center;">📩 New Contact Form Submission</h2>
    <p><b>Name:</b> ${name}</p>
    <p><b>Email:</b> ${email}</p>
    <div style="margin-top:15px; padding:15px; background:#fff; border-left:4px solid #3498db; border-radius:6px;">
      ${message}
    </div>
    <p style="font-size:12px; color:#777; text-align:center; margin-top:20px;">Sent from iNotebook Contact Form</p>
  </div>`;
}

function userTemplate({ name, message }) {
  return `
  <div style="font-family: Arial, sans-serif; padding: 20px; background:#ffffff; border-radius:10px; border:1px solid #e0e0e0; max-width:600px; margin:auto;">
    <h2 style="color:#2c3e50; text-align:center;">✅ Thanks for reaching out, ${name}!</h2>
    <p>We’ve received your message and will get back to you as soon as possible.</p>
    <h3 style="margin-top:20px;">Your Message:</h3>
    <div style="margin-top:10px; padding:15px; background:#f9f9f9; border-left:4px solid #2ecc71; border-radius:6px;">
      ${message}
    </div>
    <p style="font-size:12px; color:#777; text-align:center; margin-top:20px;">This is an automated confirmation from <b>iNotebook</b>.</p>
  </div>`;
}

async function sendContactEmails({ name, email, message }) {
  const transporter = await createTransporter();

  const admin = await transporter.sendMail({
    from: `"iNotebook Contact" <${EMAIL_USER}>`,
    to: process.env.CONTACT_RECEIVER,
    subject: "📩 New Contact Us Message",
    html: adminTemplate({ name, email, message }),
  });

  const user = await transporter.sendMail({
    from: `"iNotebook Team" <${EMAIL_USER}>`,
    to: email,
    subject: "✅ Thanks for contacting iNotebook!",
    html: userTemplate({ name, message }),
  });

  return { user, admin };
}

module.exports = { sendContactEmails };
