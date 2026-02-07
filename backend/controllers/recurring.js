const Recurring = require("../models/RecurringModel");
const Income = require("../models/Incomemodel");
const Expense = require("../models/ExpenseModel");

// Add recurring rule
exports.addRecurring = async (req, res) => {
  try {
    const { title, amount, category, type, frequency, nextDate, description } = req.body;

    if (!title || !amount || !category || !type || !frequency || !nextDate) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    const r = new Recurring({
      title,
      amount,
      category,
      type,
      frequency,
      nextDate: new Date(nextDate),
      description: description || "Auto-deducted"
    });

    await r.save();
    res.status(200).json({ message: "Recurring rule added" });
  } catch (err) {
    console.error("recurring.addRecurring:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get all recurring rules
exports.getRecurring = async (req, res) => {
  try {
    const rec = await Recurring.find().sort({ createdAt: -1 });
    res.status(200).json(rec);
  } catch (err) {
    console.error("recurring.getRecurring:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete recurring rule
exports.deleteRecurring = async (req, res) => {
  try {
    const { id } = req.params;
    await Recurring.findByIdAndDelete(id);
    res.status(200).json({ message: "Recurring Deleted" });
  } catch (err) {
    console.error("recurring.deleteRecurring:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
