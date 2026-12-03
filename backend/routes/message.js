const express = require("express");
const { body, validationResult } = require("express-validator");
const { handleContactForm } = require("../controllers/messageController");

const messageRouter = express.Router();

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

messageRouter.post(
  "/",
  [
    body("name")
      .trim()
      .isLength({ min: 3, max: 100 })
      .withMessage("Name must be between 3 and 100 characters"),
    body("email")
      .isEmail()
      .normalizeEmail()
      .withMessage("Please provide a valid email"),
    body("message")
      .trim()
      .isLength({ min: 10, max: 5000 })
      .withMessage("Message must be between 10 and 5000 characters"),
  ],
  handleValidationErrors,
  handleContactForm
);

module.exports = messageRouter;