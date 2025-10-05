import express from "express";
import Experience from "../models/Experience";
import { requireAuth } from "../middleware/auth";

const router = express.Router();

router.get("/", async (req, res) => {
  const items = await Experience.find();
  res.json(items);
});

router.post("/", requireAuth, async (req, res) => {
  const item = await Experience.create(req.body);
  res.json(item);
});

router.put("/:id", requireAuth, async (req, res) => {
  const item = await Experience.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});

router.delete("/:id", requireAuth, async (req, res) => {
  await Experience.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
