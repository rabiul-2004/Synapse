const mongoose = require("mongoose");

const NotesSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    tag: { type: String, default: "General" },
  },
  { timestamps: true }
);

const Notes = mongoose.model("Notes", NotesSchema);

module.exports = Notes;
