const Messages = require("../models/Messages");
const { sendContactEmails } = require("../services/mailService");

async function handleContactForm(req, res, next) {
  try {
    const { name, email, message } = req.body;

    const savedMessage = await Messages.create({
      name,
      email,
      message,
    });

    res.status(201).json({
      success: true,
      message: "Message received! You'll get a confirmation shortly.",
      data: savedMessage,
    });

    // Send emails asynchronously (don't await)
    sendContactEmails({ name, email, message })
      .then((data) =>
        console.log(
          `Email sent successfully to ${email} with id ${data.user.messageId}`
        )
      )
      .catch((err) => console.error("Email sending failed:", err));
  } catch (err) {
    next(err);
  }
}

module.exports = { handleContactForm };