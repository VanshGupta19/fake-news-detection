import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const router = express.Router();

// POST /api/auth/signup
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password)
      return res.status(400).json({ message: "All fields are required." });

    const existing = await User.findOne({ email });
    if (existing) return res.status(409).json({ message: "Email already registered." });

    const user = await User.create({ name, email, password }); // plain text as requested

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1h"
    });

    return res.status(201).json({ token, user: { name: user.name, email: user.email } });
  } catch (e) {
    return res.status(500).json({ message: "Server error.", error: e.message });
  }
});

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password)
      return res.status(400).json({ message: "Email and password are required." });

    const user = await User.findOne({ email });
    if (!user) return res.status(401).json({ message: "Invalid credentials." });

    // plain comparison (since no hashing)
    if (user.password !== password)
      return res.status(401).json({ message: "Invalid credentials." });

    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, {
      expiresIn: "1h"
    });

    return res.json({ token, user: { name: user.name, email: user.email } });
  } catch (e) {
    return res.status(500).json({ message: "Server error.", error: e.message });
  }
});

export default router;
