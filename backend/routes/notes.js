const express = require("express");

const notesRouter = express.Router();

notesRouter.get("/", (req, res) => {
  res.send("Hello World");
});

module.exports = notesRouter;
