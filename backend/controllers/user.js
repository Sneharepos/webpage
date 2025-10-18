const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const mongoose = require("mongoose");
const User = require("../models/user");
const zod = require("zod");
const dotenv = require("dotenv").config();

const jwt_key = process.env.JWT_SECRET;

const signupBody = zod.object({
  email: zod.string().email(),
  username: zod.string(),
  password: zod.string().min(1),
});

const signupHandler = async (req, res) => {
  const { email, username, password } = req.body;
  const image = req.file;
  const imagePath = req.file.path;

  console.log(req.file);

  const isValid = signupBody.safeParse({ email, username, password });

  if (isValid.success === false) {
    return res.status(404).json({ msg: "Invalid Credentials" });
  }

  const success = signupBody.safeParse({
    email,
    username,
    password,
  });


  try {
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(401).json({ message: "Existing User" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      image: imagePath,
    });

    await newUser.save();

    return res.status(200).json({ message: "New User Created", user: newUser });
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};

const signinBody = zod.object({
  email: zod.string().email(),
  password: zod.string().min(1),
});

const signinHandler = async (req, res) => {
  const { email, password } = req.body;
  try {
    const isUser = await User.findOne({ email });

    const isMatch = await bcrypt.compare(password, isUser.password);

    if (!isMatch) {
      res.status(404).json({
        success: "false",
        message: "Invalid Password or email",
      });
    }

    if (!isUser) {
      return res.status(401).json({ message: "Inavlid User" });
    }

    const token = jwt.sign({ id: isUser._id }, jwt_key);

    return res
      .status(201)
      .json({ message: "Signed In", user: isUser, token: token });
  } catch (err) {
    console.error("Error:", err);
    return res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  signinHandler,
  signupHandler,
};
