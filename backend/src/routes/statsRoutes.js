import express from "express";
import Token from "../models/Token.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

router.get("/overview", auth, async (req, res) => {
  try {
    const today = new Date().toISOString().slice(0, 10);
    const tokens = await Token.find({ date: today });

    const total = tokens.length;
    const completed = tokens.filter((t) => t.status === "COMPLETED").length;
    const waiting = tokens.filter((t) => t.status === "WAITING").length;

    const completedWithTimes = tokens.filter(
      (t) => t.calledAt && t.createdAt
    );
    let avgWaitMins = 0;
    if (completedWithTimes.length) {
      const totalMs = completedWithTimes.reduce(
        (sum, t) => sum + (t.calledAt - t.createdAt),
        0
      );
      avgWaitMins = Math.round(totalMs / completedWithTimes.length / 60000);
    }

    res.json({
      total,
      completed,
      waiting,
      avgWaitMins,
    });
  } catch (err) {
    res.status(500).json({ message: "Error", error: err.message });
  }
});

export default router;
