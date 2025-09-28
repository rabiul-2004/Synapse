const express = require("express");
require("dotenv").config();
const { connectToMongo } = require("./db");
const userRouter = require("./routes/user");
const notesRouter = require("./routes/notes");
const messageRouter = require("./routes/message");
const cors = require("cors");

const app = express();

connectToMongo();

app.use(cors());
app.use(express.json());

app.get(`/`, (req, res) => {
  res.send("Hello World");
});

app.use("/api/user", userRouter);
app.use("/api/notes", notesRouter);
app.use("/api/message", messageRouter);

app.listen(process.env.PORT, () => {
  console.log(
    `iNotebook backend listening http://localhost:${process.env.PORT}`
  );
});
