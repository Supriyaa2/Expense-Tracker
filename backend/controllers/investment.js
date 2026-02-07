const Investment = require("../models/InvestmentModel");

// Add investment
exports.addInvestment = async (req, res) => {
  try {
    const { title, amount, category, startDate, maturityDate, annualReturn, notes } = req.body;

    // validation
    if (!title || amount === undefined || !category || !startDate) {
      return res.status(400).json({ message: "All fields are required!" });
    }
    if (Number(amount) <= 0 || isNaN(Number(amount))) {
      return res.status(400).json({ message: "Amount must be a positive number!" });
    }

    const inv = new Investment({
      title,
      amount: Number(amount),
      category,
      startDate: new Date(startDate),
      maturityDate: maturityDate ? new Date(maturityDate) : undefined,
      annualReturn: annualReturn ? Number(annualReturn) : 0,
      notes: notes || ""
    });

    await inv.save();
    res.status(200).json({ message: "Investment added" });
  } catch (err) {
    console.error("investment.addInvestment:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Get investments
exports.getInvestments = async (req, res) => {
  try {
    const items = await Investment.find().sort({ createdAt: -1 });
    res.status(200).json(items);
  } catch (err) {
    console.error("investment.getInvestments:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Delete
exports.deleteInvestment = async (req, res) => {
  try {
    const { id } = req.params;
    await Investment.findByIdAndDelete(id);
    res.status(200).json({ message: "Investment deleted" });
  } catch (err) {
    console.error("investment.deleteInvestment:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
