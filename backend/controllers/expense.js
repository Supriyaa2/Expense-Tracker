const ExpenseSchema = require("../models/ExpenseModel");

// ================= ADD EXPENSE =================
exports.addExpense = async (req, res) => {
  const { title, amount, category, description, date } = req.body;

  try {
    // validations
    if (!title || !category || !description || !date) {
      return res.status(400).json({ message: "All fields are required!" });
    }

    if (Number(amount) <= 0) {

      return res
        .status(400)
        .json({ message: "Amount must be a positive number!" });
    }

    const expense = new ExpenseSchema({
      title,
      amount,
      category,
      description,
      date,
    });

    await expense.save();

    res.status(200).json({ message: "Expense Added" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ================= GET EXPENSES =================
exports.getExpense = async (req, res) => {
  try {
    const expenses = await ExpenseSchema.find().sort({ createdAt: -1 });
    res.status(200).json(expenses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server Error" });
  }
};

// ================= DELETE EXPENSE =================
exports.deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;

    if (!id) {
      return res.status(400).json({ msg: "Expense ID missing" });
    }

    const deletedExpense = await ExpenseSchema.findByIdAndDelete(id);

    if (!deletedExpense) {
      return res.status(404).json({ msg: "Expense not found" });
    }

    res.status(200).json({ msg: "Expense deleted successfully" });
  } catch (err) {
    console.error("Delete expense error:", err);
    res.status(500).json({ msg: "Server error while deleting expense" });
  }
};
