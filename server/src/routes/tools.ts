import express from "express";
import Tool from "../models/Tool";
import { requireAuth } from "../middleware/auth";

const router = express.Router();

router.get("/", async (req, res) => {
  const items = await Tool.find();
  res.json(items);
});

router.post("/", requireAuth, async (req, res) => {
  const item = await Tool.create(req.body);
  res.json(item);
});

router.put("/:id", requireAuth, async (req, res) => {
  const item = await Tool.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});

router.delete("/:id", requireAuth, async (req, res) => {
  await Tool.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
