const express = require("express");
const User = require("../models/User");
const { body, validationResult } = require("express-validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const fetchUser = require("../middlewares/fetchUser");

const jwt_Secret = "thisIs@#$rabiul&^Sarkar";

const userRouter = express.Router();

userRouter.post(
  "/signup",
  [
    body("name", "Name must be at least 3 characters").isLength({ min: 3 }),
    body("email", "Enter a valid email").isEmail(),
    body("password", "Password must be at least 8 characters").isLength({
      min: 5,
    }),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(req.body.password, salt);
    User.create({
      name: req.body.name,
      email: req.body.email,
      password: hashedPassword,
    })
      .then((user) => {
        const token = jwt.sign(user.id, jwt_Secret);
        return res.json({ success: true, token });
      })
      .catch((err) => {
        console.log("Error in creating user:", err.errmsg);
        return res
          .status(500)
          .json({ success: false, error: err.code, message: err.errmsg });
      });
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

    const user = await User.findOne({
      email: req.body.email,
    });

    if (!user) {
      return res
        .status(400)
        .json({ success: false, error: "User Does Not Exists!!" });
    }

    const validPassword = await bcrypt.compare(
      req.body.password,
      user.password
    );

    if (validPassword) {
      const token = jwt.sign(user.id, jwt_Secret);
      return res.json({ success: true, token });
    }

    return res
      .status(400)
      .json({ success: false, error: "Invalid Password!!!" });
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
