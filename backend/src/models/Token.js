import mongoose from "mongoose";

const tokenSchema = new mongoose.Schema(
  {
    tokenNumber: { type: String, required: true }, // e.g. T021
    date: { type: String, required: true }, // "2025-11-15"
    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    customerName: { type: String },
    phone: { type: String },
    status: {
      type: String,
      enum: ["WAITING", "CALLED", "COMPLETED", "SKIPPED", "CANCELLED"],
      default: "WAITING",
    },
    counter: { type: Number },
    createdAt: { type: Date, default: Date.now },
    calledAt: { type: Date },
    completedAt: { type: Date },
  },
  { timestamps: true }
);

export default mongoose.model("Token", tokenSchema);
