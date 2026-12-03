const express = require("express");
require("dotenv").config();
const { connectToMongo } = require("./db");
const userRouter = require("./routes/user");
const notesRouter = require("./routes/notes");
const messageRouter = require("./routes/message");
const cors = require("cors");
const helmet = require("helmet");
const sanitizeInput = require("./middlewares/sanitizeInput");
const errorHandler = require("./middlewares/errorHandler");

const app = express();

// Connect to MongoDB (cached for serverless)
connectToMongo().catch((err) => {
  console.error("Failed to connect to MongoDB:", err);
  process.exit(1);
});

// CSP nonce generator
app.use((req, res, next) => {
  const nonce = Buffer.from(require("crypto").randomBytes(16)).toString("base64");
  res.locals.nonce = nonce;
  next();
});

// Security headers with CSP
app.use(
  helmet({
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: [
          "'self'",
          (req, res) => `'nonce-${res.locals.nonce}'`,
          "'strict-dynamic'",
        ],
        styleSrc: [
          "'self'",
          (req, res) => `'nonce-${res.locals.nonce}'`,
          "https://fonts.googleapis.com",
        ],
        styleSrcElem: [
          "'self'",
          (req, res) => `'nonce-${res.locals.nonce}'`,
          "https://fonts.googleapis.com",
        ],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        imgSrc: ["'self'", "data:", "https:", "blob:"],
        connectSrc: [
          "'self'",
          process.env.FRONTEND_URL || "http://localhost:5173",
          "https://fonts.googleapis.com",
          "https://fonts.gstatic.com",
        ],
        frameSrc: ["'none'"],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
        upgradeInsecureRequests: process.env.NODE_ENV === "production" ? [] : null,
      },
    },
    crossOriginEmbedderPolicy: false,
    hidePoweredBy: true,
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
    referrerPolicy: { policy: "strict-origin-when-cross-origin" },
    crossOriginResourcePolicy: { policy: "same-origin" },
    crossOriginOpenerPolicy: { policy: "same-origin" },
    dnsPrefetchControl: { allow: false },
    permittedCrossDomainPolicies: { permittedPolicies: "none" },
  })
);

// CORS - restricted to frontend origin
const frontendUrl = process.env.FRONTEND_URL;
if (!frontendUrl) {
  console.warn("FRONTEND_URL not set, CORS will be restrictive");
}
app.use(
  cors({
    origin: frontendUrl || false,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Body parser with size limit
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// Input sanitization
app.use(sanitizeInput);

// Health check
app.get("/", (req, res) => {
  res.json({ success: true, message: "API is running" });
});

// API Routes
app.use("/api/user", userRouter);
app.use("/api/notes", notesRouter);
app.use("/api/message", messageRouter);

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ success: false, error: "Route not found" });
});

// Centralized error handler (must be last)
app.use(errorHandler);

// Handle unhandled promise rejections
process.on("unhandledRejection", (reason, promise) => {
  console.error("Unhandled Rejection at:", promise, "reason:", reason);
});

// Handle uncaught exceptions
process.on("uncaughtException", (error) => {
  console.error("Uncaught Exception:", error);
  process.exit(1);
});

// Start server (Render sets PORT, local dev uses 3000)
if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Backend listening on http://localhost:${PORT}`);
  });
}

module.exports = app;