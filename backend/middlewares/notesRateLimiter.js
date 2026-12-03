const rateLimit = require("express-rate-limit");

const notesRateLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 60, // 60 requests per minute per IP
  message: { success: false, error: "Too many requests, please slow down" },
  standardHeaders: true,
  legacyHeaders: false,
  keyGenerator: (req) => req.ip,
});

module.exports = notesRateLimiter;