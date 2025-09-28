const express = require("express");
const Messages = require("../models/Messages");
const { body, validationResult } = require("express-validator");

const messageRouter = express.Router();

messageRouter.post(
  "/",
  [
    body("name")
      .trim()
      .isLength({ min: 3 })
      .withMessage("Name should be at least 3 characters"),
    body("email")
      .isEmail()
      .normalizeEmail()
      .withMessage("Please provide a valid email"),
    body("message")
      .trim()
      .isLength({ min: 10 })
      .withMessage("Message should be at least 10 characters"),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const { name, email, message } = req.body;

      const savedMessage = await Messages.create({
        name,
        email,
        message,
        createdAt: new Date(),
      });

      return res.json({
        success: true,
        message: "Message received successfully!",
        data: savedMessage,
      });
    } catch (err) {
      console.error("Error saving message:", err);
      return res.status(500).json({
        success: false,
        error: "Internal Server Error. Please try again later.",
      });
    }
  }
);

module.exports = messageRouter;
