const express = require("express");
const { body, validationResult } = require("express-validator");
const { handleContactForm } = require("../controllers/messageController");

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
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }
    next();
  },
  handleContactForm
);

module.exports = messageRouter;
