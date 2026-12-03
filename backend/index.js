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

// Security headers
app.use(
  helmet({
    contentSecurityPolicy: false, // We'll set our own if needed
    crossOriginEmbedderPolicy: false,
    hidePoweredBy: true,
    hsts: {
      maxAge: 31536000,
      includeSubDomains: true,
      preload: true,
    },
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

// Start server only if not running on Vercel
if (process.env.VERCEL !== "1" && require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Backend listening on http://localhost:${PORT}`);
  });
}

module.exports = app;