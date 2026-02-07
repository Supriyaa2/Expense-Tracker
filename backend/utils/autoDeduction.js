const Recurring = require("../models/RecurringModel");
const Income = require("../models/Incomemodel");
const Expense = require("../models/ExpenseModel");

function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function addMonths(date, months) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + months);
  return d;
}

exports.processRecurring = async () => {
  try {
    const today = new Date();
    // fetch all rules
    const rules = await Recurring.find();

    for (let rule of rules) {
      const next = new Date(rule.nextDate);

      // if due today or earlier, process it
      if (next <= today) {
        // create corresponding income or expense using your models' expected fields
        if (rule.type === "income") {
          await Income.create({
            title: rule.title,
            amount: rule.amount,
            category: rule.category,
            description: rule.description || "Auto-deducted income",
            date: today
          });
        } else {
          await Expense.create({
            title: rule.title,
            amount: rule.amount,
            category: rule.category,
            description: rule.description || "Auto-deducted expense",
            date: today
          });
        }

        // compute new nextDate based on frequency
        let newNext = new Date(rule.nextDate);
        if (rule.frequency === "daily") {
          newNext = addDays(newNext, 1);
        } else if (rule.frequency === "weekly") {
          newNext = addDays(newNext, 7);
        } else if (rule.frequency === "monthly") {
          newNext = addMonths(newNext, 1);
        }

        // update the rule
        rule.nextDate = newNext;
        await rule.save();
      }
    }
  } catch (err) {
    console.error("processRecurring error:", err);
  }
};
