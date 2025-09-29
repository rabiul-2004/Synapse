const Messages = require("../models/Messages");
const { sendContactEmails } = require("../services/mailService");

async function handleContactForm(req, res) {
  try {
    const { name, email, message } = req.body;

    const savedMessage = await Messages.create({
      name,
      email,
      message,
      createdAt: new Date(),
    });

    res.json({
      success: true,
      message: "Message received! You’ll get a confirmation shortly.",
      data: savedMessage,
    });

    sendContactEmails({ name, email, message })
      .then((data) =>
        console.log(
          `Email sen successfully to ${email} with id ${data.user.messageId}`
        )
      )
      .catch((err) => console.error("Email sending failed:", err));
  } catch (err) {
    console.error("Contact form error:", err);
    return res.status(500).json({
      success: false,
      error: "Internal Server Error. Please try again later.",
    });
  }
}

module.exports = { handleContactForm };
