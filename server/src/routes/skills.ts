import express from "express";
import Skill from "../models/Skill";
import { requireAuth } from "../middleware/auth";

const router = express.Router();

router.get("/", async (req, res) => {
  const items = await Skill.find();
  res.json(items);
});

router.post("/", requireAuth, async (req, res) => {
  const item = await Skill.create(req.body);
  res.json(item);
});

router.put("/:id", requireAuth, async (req, res) => {
  const item = await Skill.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(item);
});

router.delete("/:id", requireAuth, async (req, res) => {
  await Skill.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

export default router;
