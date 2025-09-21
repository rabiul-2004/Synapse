const express = require("express");
const Notes = require("../models/Notes");
const fetchUser = require("../middlewares/fetchUser");
const { body, validationResult } = require("express-validator");

const notesRouter = express.Router();

notesRouter.get("/getallnotes", fetchUser, async (req, res) => {
  const allnotes = await Notes.find({ user: req.user });
  return res.send(allnotes);
});

notesRouter.post(
  "/createnote",
  [
    body("title", "Title should be atleast 3 characters").isLength({ min: 3 }),
    body("description", "Desription should be atleast 5 characters").isLength({
      min: 5,
    }),
  ],
  fetchUser,
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    const data = req.body;
    const note = await Notes.create({ ...data, user: req.user });
    return res.send(note);
  }
);

notesRouter.put("/updatenote/:id", fetchUser, async (req, res) => {
  const newNote = {};
  if (req.body.title) {
    newNote.title = req.body.title;
  }

  if (req.body.description) {
    newNote.description = req.body.description;
  }

  if (req.body.tag) {
    newNote.tag = req.body.tag;
  }

  var note = await Notes.findById(req.params.id);
  if (!note) {
    return res.status(404).send("Not Found !!");
  }

  if (note.user.toString() !== req.user) {
    return res.status(401).send("Invalid User !!");
  }

  note = await Notes.findByIdAndUpdate(
    req.params.id,
    { $set: newNote },
    { new: true }
  );

  return res.json(note);
});

notesRouter.delete("/deletenote/:id", fetchUser, async (req, res) => {
  var note = await Notes.findById(req.params.id);
  if (!note) {
    return res.status(404).send("Not Found !!");
  }

  if (note.user.toString() !== req.user) {
    return res.status(401).send("Invalid User !!");
  }

  note = await Notes.findByIdAndDelete(req.params.id);

  return res.send("Note deleted successfully !!");
});

module.exports = notesRouter;
