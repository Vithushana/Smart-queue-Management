import express from "express";
import Service from "../models/Service.js";
import { auth } from "../middleware/auth.js";

const router = express.Router();

// public - active services
router.get("/", async (req, res) => {
  const services = await Service.find({ isActive: true }).sort({ priority: 1 });
  res.json(services);
});

// admin create
router.post("/", auth, async (req, res) => {
  try {
    const service = await Service.create(req.body);
    res.json(service);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error creating service", error: err.message });
  }
});

export default router;
