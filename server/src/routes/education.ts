import express from "express";
import Education from "../models/Education";
import { requireAuth } from "../middleware/auth";

const router = express.Router();

router.get("/", async (req, res) => {
  const items = await Education.find();
  res.json(items);
});

router.post("/", requireAuth, async (req, res) => {
  const item = await Education.create(req.body);
  res.json(item);
});

router.put("/:id", requireAuth, async (req, res) => {
  const item = await Education.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});

router.delete("/:id", requireAuth, async (req, res) => {
  await Education.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
