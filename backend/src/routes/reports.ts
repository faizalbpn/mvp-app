import { Router } from "express";
import db from "../db";
import multer from "multer";
import path from "path";
import fs from "fs";
import jwt from "jsonwebtoken";

const router = Router();
const uploadDir = process.env.UPLOAD_DIR || path.join(__dirname, "../uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => cb(null, `${Date.now()}-${file.originalname}`),
});
const upload = multer({ storage });

function authMiddleware(req: any, res: any, next: any) {
  const auth = req.headers.authorization?.split(" ")[1];
  if (!auth) return res.status(401).json({ error: "no token" });
  try {
    const payload: any = jwt.verify(auth, process.env.JWT_SECRET || "secret");
    req.user = payload;
    next();
  } catch {
    res.status(401).json({ error: "invalid token" });
  }
}

router.get("/", async (_req, res) => {
  const r = await db.query("SELECT id, title, description, photo_url, lat, lng, created_at FROM reports ORDER BY created_at DESC");
  res.json(r.rows);
});

router.post("/", authMiddleware, upload.single("photo"), async (req: any, res) => {
  const { title, description, lat, lng } = req.body;
  const photo_url = req.file ? `/uploads/${path.basename(req.file.path)}` : null;
  const result = await db.query(
    "INSERT INTO reports (user_id, title, description, photo_url, lat, lng) VALUES ($1,$2,$3,$4,$5,$6) RETURNING id, title, description, photo_url, lat, lng, created_at",
    [req.user.sub, title, description, photo_url, lat ? parseFloat(lat) : null, lng ? parseFloat(lng) : null]
  );
  res.json(result.rows[0]);
});

export default router;
