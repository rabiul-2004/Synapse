const express = require("express");
const User = require("../models/User");
const { body, validationResult } = require("express-validator");

const userRouter = express.Router();

userRouter.get("/", (req, res) => {
  res.send("Hello World");
});

userRouter.post(
  "/",
  [
    body("name", "Name must be at least 3 characters").isLength({ min: 3 }),
    body("email", "Enter a valid email").isEmail(),
    body("password", "Password must be at least 8 characters").isLength({
      min: 5,
    }),
  ],
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    User.create({ ...req.body })
      .then((user) => {
        return res.send(user);
      })
      .catch((err) => {
        console.log("Error in creating user:", err.errmsg);
        return res.status(500).json({ error: err.code, message: err.errmsg });
      });
  }
);

module.exports = userRouter;
