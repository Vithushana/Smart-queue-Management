import express from "express";
import Token from "../models/Token.js";
import Service from "../models/Service.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

const getNextTokenNumber = async (date) => {
  const last = await Token.find({ date }).sort({ createdAt: -1 }).limit(1);
  if (!last.length) return "T001";
  const lastNum = parseInt(last[0].tokenNumber.slice(1), 10);
  const next = lastNum + 1;
  return "T" + String(next).padStart(3, "0");
};

// public create token
router.post("/", async (req, res) => {
  try {
    const { serviceId, customerName, phone } = req.body;
    const service = await Service.findById(serviceId);
    if (!service || !service.isActive) {
      return res.status(400).json({ message: "Invalid service" });
    }

    const today = new Date();
    const dateStr = today.toISOString().slice(0, 10);
    const tokenNumber = await getNextTokenNumber(dateStr);

    const token = await Token.create({
      tokenNumber,
      date: dateStr,
      service: service._id,
      customerName,
      phone,
    });

    res.json(token);
  } catch (err) {
    res.status(500).json({ message: "Error creating token", error: err.message });
  }
});

// public live
router.get("/live", async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const tokens = await Token.find({ date: today })
      .populate("service")
      .sort({ createdAt: 1 });

    const nowServing = tokens.find((t) => t.status === "CALLED") || null;
    const waiting = tokens.filter((t) => t.status === "WAITING");
    const completed = tokens.filter((t) => t.status === "COMPLETED");

    res.json({
      nowServing,
      waiting,
      completed: completed.slice(-5),
    });
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
});

// staff: today's tokens
router.get("/today", auth, async (req, res) => {
  const today = new Date().toISOString().slice(0, 10);
  const tokens = await Token.find({ date: today })
    .populate("service")
    .sort({ createdAt: 1 });
  res.json(tokens);
});

// staff: update status
router.patch("/:id/status", auth, async (req, res) => {
  try {
    const { status, counter } = req.body;

    const update = { status };
    if (status === "CALLED") update.calledAt = new Date();
    if (status === "COMPLETED") update.completedAt = new Date();
    if (counter !== undefined) update.counter = counter;

    const token = await Token.findByIdAndUpdate(
      req.params.id,
      { $set: update },
      { new: true }
    );

    res.json(token);
  } catch (err) {
    res.status(500).json({ message: "Error updating status", error: err.message });
  }
});

export default router;
