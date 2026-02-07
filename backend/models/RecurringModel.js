const mongoose = require("mongoose");

const RecurringSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    type: { type: String, enum: ["income", "expense"], required: true },
    frequency: { type: String, enum: ["daily", "weekly", "monthly"], required: true },
    nextDate: { type: Date, required: true }, // next scheduled date to run
    description: { type: String, default: "Auto-deducted" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Recurring", RecurringSchema);
