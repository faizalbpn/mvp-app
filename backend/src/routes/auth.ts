import { Router } from "express";
import db from "../db";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
const router = Router();

router.post("/register", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "email & password required" });
  const hash = await bcrypt.hash(password, 10);
  try {
    const result = await db.query(
      "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, created_at",
      [email, hash]
    );
    res.json({ user: result.rows[0] });
  } catch (err: any) {
    if (err.code === "23505") return res.status(409).json({ error: "email exists" });
    res.status(500).json({ error: "db error" });
  }
});

router.post("/login", async (req, res) => {
  const { email, password } = req.body;
  const r = await db.query("SELECT id, email, password_hash FROM users WHERE email = $1", [email]);
  const user = r.rows[0];
  if (!user) return res.status(401).json({ error: "invalid credentials" });
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ error: "invalid credentials" });
  const token = jwt.sign({ sub: user.id, email: user.email }, process.env.JWT_SECRET || "secret", {
    expiresIn: "7d",
  });
  res.json({ token });
});

export default router;
