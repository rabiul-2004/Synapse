const express = require("express");
const Notes = require("../models/Notes");
const fetchUser = require("../middlewares/fetchUser");
const validateObjectId = require("../middlewares/validateObjectId");
const { body, validationResult } = require("express-validator");
const notesRateLimiter = require("../middlewares/notesRateLimiter");

const notesRouter = express.Router();

// Apply rate limiting to all notes routes
notesRouter.use(fetchUser, notesRateLimiter);

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

// GET /api/notes/getallnotes - Get all notes for authenticated user (with pagination)
notesRouter.get("/getallnotes", async (req, res, next) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
    const skip = (page - 1) * limit;

    const [notes, total] = await Promise.all([
      Notes.find({ user: req.user })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Notes.countDocuments({ user: req.user }),
    ]);

    return res.json({
      success: true,
      notes,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

// POST /api/notes/createnote - Create a new note
notesRouter.post(
  "/createnote",
  [
    body("title")
      .trim()
      .isLength({ min: 3, max: 100 })
      .withMessage("Title must be between 3 and 100 characters"),
    body("description")
      .trim()
      .isLength({ min: 5, max: 5000 })
      .withMessage("Description must be between 5 and 5000 characters"),
    body("tag")
      .optional()
      .trim()
      .isLength({ max: 30 })
      .withMessage("Tag cannot exceed 30 characters"),
  ],
  handleValidationErrors,
  async (req, res, next) => {
    try {
      // Whitelist fields - no mass assignment
      const { title, description, tag } = req.body;

      const note = await Notes.create({
        title,
        description,
        tag: tag || "General",
        user: req.user,
      });

      return res.status(201).json({ success: true, note });
    } catch (error) {
      next(error);
    }
  }
);

// PUT /api/notes/updatenote/:id - Update a note
notesRouter.put(
  "/updatenote/:id",
  validateObjectId("id"),
  [
    body("title")
      .optional()
      .trim()
      .isLength({ min: 3, max: 100 })
      .withMessage("Title must be between 3 and 100 characters"),
    body("description")
      .optional()
      .trim()
      .isLength({ min: 5, max: 5000 })
      .withMessage("Description must be between 5 and 5000 characters"),
    body("tag")
      .optional()
      .trim()
      .isLength({ max: 30 })
      .withMessage("Tag cannot exceed 30 characters"),
  ],
  handleValidationErrors,
  async (req, res, next) => {
    try {
      const note = await Notes.findById(req.params.id);
      if (!note) {
        return res.status(404).json({ success: false, error: "Note not found" });
      }

      // Authorization check
      if (note.user.toString() !== req.user) {
        return res.status(403).json({ success: false, error: "Not authorized" });
      }

      // Whitelist fields
      const { title, description, tag } = req.body;
      const updateData = {};
      if (title !== undefined) updateData.title = title;
      if (description !== undefined) updateData.description = description;
      if (tag !== undefined) updateData.tag = tag;

      const updatedNote = await Notes.findByIdAndUpdate(
        req.params.id,
        { $set: updateData },
        { new: true, runValidators: true }
      );

      return res.json({ success: true, note: updatedNote });
    } catch (error) {
      next(error);
    }
  }
);

// DELETE /api/notes/deletenote/:id - Delete a note
notesRouter.delete(
  "/deletenote/:id",
  validateObjectId("id"),
  async (req, res, next) => {
    try {
      const note = await Notes.findById(req.params.id);
      if (!note) {
        return res.status(404).json({ success: false, error: "Note not found" });
      }

      // Authorization check
      if (note.user.toString() !== req.user) {
        return res.status(403).json({ success: false, error: "Not authorized" });
      }

      await Notes.findByIdAndDelete(req.params.id);

      return res.json({ success: true, message: "Note deleted successfully" });
    } catch (error) {
      next(error);
    }
  }
);

module.exports = notesRouter;