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

notesRouter.put("/updatenote/:id", async (req, res) => {
  return res.send(req.params.id);
});

notesRouter.delete("/deletenote/:id", async (req, res) => {
  return res.send(req.params.id);
});

module.exports = notesRouter;
