const mongoose = require("mongoose");

const InvestmentSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    amount: { type: Number, required: true },
    category: { type: String, required: true },
    startDate: { type: Date, required: true },
    maturityDate: { type: Date }, // optional
    annualReturn: { type: Number, default: 0 }, // percent
    notes: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Investment", InvestmentSchema);
