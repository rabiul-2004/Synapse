const express = require("express");
require("dotenv").config();
const User = require("../models/User");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fetchUser = require("../middlewares/fetchUser");

const userRouter = express.Router();

userRouter.post(
  "/signup",
  [
    body("name", "Name must be at least 3 characters").isLength({ min: 3 }),
    body("email", "Enter a valid email").isEmail(),
    body("password", "Password must be at least 8 characters").isLength({
      min: 8,
    }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    try {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(req.body.password, salt);

      const user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password: hashedPassword,
      });

      const token = jwt.sign(user.id, process.env.JWT_SECRET);

      return res.json({ success: true, token });
    } catch (err) {
      if (err.code === 11000) {
        return res.json({ success: false, error: "Email already registered!" });
      }

      return res
        .status(500)
        .json({ success: false, error: "Internal Server Error" });
    }
  }
);

userRouter.post(
  "/login",
  [
    body("email", "Enter a valid email").isEmail(),
    body("password", "Password can not be empty").exists(),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    try {
      const user = await User.findOne({
        email: req.body.email,
      });

      if (!user) {
        return res.json({ success: false, error: "User Does Not Exists!!" });
      }

      const validPassword = await bcrypt.compare(
        req.body.password,
        user.password
      );

      if (validPassword) {
        const token = jwt.sign(user.id, process.env.JWT_SECRET);
        return res.json({ success: true, token });
      }

      return res.json({ success: false, error: "Invalid Password!!!" });
    } catch (error) {
      return res.status(500).json({ success: false, error });
    }
  }
);

userRouter.post("/getuser", fetchUser, async (req, res) => {
  try {
    const userId = req.user;
    const userdata = await User.findById(userId).select("-password");
    return res.json({ success: true, userdata });
  } catch (error) {
    console.error(error);
    return res
      .status(500)
      .json({ success: false, error: "Internel Server Error!!!" });
  }
});

module.exports = userRouter;
