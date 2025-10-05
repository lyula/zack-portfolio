import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User";

// bcrypt has a native binary which can fail to load on some environments.
// Try to require the native "bcrypt" first, and fall back to the pure-JS
// implementation "bcryptjs" when needed.
let bcrypt: any;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  bcrypt = require("bcrypt");
} catch (e) {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  bcrypt = require("bcryptjs");
}

const router = express.Router();

router.post("/register", async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) return res.status(400).json({ message: "Missing fields" });
  const hashed = await bcrypt.hash(password, 10);
  try {
    const u = await User.create({ username, password: hashed });
    res.json({ ok: true, user: { id: u._id, username: u.username } });
  } catch (e) {
    res.status(500).json({ message: "Failed" });
  }
});

router.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const u = await User.findOne({ username });
  if (!u) return res.status(401).json({ message: "Invalid" });
  const ok = await bcrypt.compare(password, u.password);
  if (!ok) return res.status(401).json({ message: "Invalid" });
  const token = jwt.sign({ id: u._id, username: u.username }, process.env.JWT_SECRET || "secret", { expiresIn: "7d" });
  res.json({ ok: true, token });
});

export default router;
