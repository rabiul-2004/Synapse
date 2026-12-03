const mongoose = require("mongoose");

const NotesSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      minlength: [3, "Title must be at least 3 characters"],
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true,
      minlength: [5, "Description must be at least 5 characters"],
      maxlength: [5000, "Description cannot exceed 5000 characters"],
    },
    tag: {
      type: String,
      default: "General",
      trim: true,
      maxlength: [30, "Tag cannot exceed 30 characters"],
    },
  },
  { timestamps: true }
);

NotesSchema.index({ user: 1, createdAt: -1 });
NotesSchema.index({ user: 1, title: "text", description: "text" });

module.exports = mongoose.model("Notes", NotesSchema);