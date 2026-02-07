import React, { useEffect, useState } from "react";
import { useGlobalContext } from "../../context/globalContext";
import ExpenseForm from "./ExpenseForm";
import IncomeItem from "../IncomeItem/IncomeItem";
import Search from "../Search/Search";

function Expenses() {
  const { expenses, getExpenses, deleteExpense, totalExpenses } =
    useGlobalContext();

  const [search, setSearch] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
  getExpenses();
}, [getExpenses]);

  /* ---------------- DATE HELPERS ---------------- */

  const normalizeExpenseDate = (dateValue) => {
    if (!dateValue) return null;

    if (dateValue instanceof Date) {
      const d = new Date(dateValue);
      d.setHours(0, 0, 0, 0);
      return d;
    }

    if (typeof dateValue === "string" && dateValue.includes("T")) {
      const d = new Date(dateValue);
      d.setHours(0, 0, 0, 0);
      return d;
    }

    if (typeof dateValue === "string" && dateValue.includes("/")) {
      const [day, month, year] = dateValue.split("/");
      return new Date(year, month - 1, day);
    }

    return null;
  };

  const normalizeInputDate = (dateStr) => {
    if (!dateStr) return null;
    const d = new Date(dateStr);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  /* ---------------- QUICK FILTERS ---------------- */

  const setLastDays = (days) => {
    const today = new Date();
    const past = new Date();
    past.setDate(today.getDate() - days);

    setStartDate(past.toISOString().split("T")[0]);
    setEndDate(today.toISOString().split("T")[0]);
  };

  const setThisMonth = () => {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);

    setStartDate(firstDay.toISOString().split("T")[0]);
    setEndDate(now.toISOString().split("T")[0]);
  };

  /* ---------------- FILTER LOGIC ---------------- */

  const filteredExpenses = expenses.filter((it) => {
    const matchSearch =
      it.title?.toLowerCase().includes(search.toLowerCase()) ||
      it.category?.toLowerCase().includes(search.toLowerCase()) ||
      it.description?.toLowerCase().includes(search.toLowerCase());

    const expenseDate = normalizeExpenseDate(it.date);
    const from = normalizeInputDate(startDate);
    const to = normalizeInputDate(endDate);

    const matchDate =
      (!from || (expenseDate && expenseDate >= from)) &&
      (!to || (expenseDate && expenseDate <= to));

    return matchSearch && matchDate;
  });

  return (
    <div style={{ padding: 30 }}>
      <h1>Expenses</h1>

      <h2>
        Total Expense: <span>₹{totalExpenses()}</span>
      </h2>

      <Search
        value={search}
        onChange={setSearch}
        placeholder="Search expense (title, category, description)..."
      />

      {/* ================= FILTER SECTION ================= */}

      <h3 style={{ marginTop: 20, color: "#222260" }}>
        Expenses Between Dates
      </h3>

      <div style={filterBarStyle}>
        <div style={dateGroupStyle}>
          <label>From</label>
          <input
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            style={dateInputStyle}
          />
        </div>

        <span style={arrowStyle}>→</span>

        <div style={dateGroupStyle}>
          <label>To</label>
          <input
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            style={dateInputStyle}
          />
        </div>

        {(startDate || endDate) && (
          <button
            style={clearBtnStyle}
            onClick={() => {
              setStartDate("");
              setEndDate("");
            }}
          >
            Clear
          </button>
        )}
      </div>

      {/* QUICK FILTER BUTTONS */}
      <div style={quickBtnRow}>
        <button onClick={() => setLastDays(7)}>Last 7 Days</button>
        <button onClick={() => setLastDays(30)}>Last 30 Days</button>
        <button onClick={setThisMonth}>This Month</button>
      </div>

      {/* ================= MAIN CONTENT ================= */}

      <div style={{ display: "flex", gap: 25, marginTop: 20 }}>
        <div style={{ flex: 1 }}>
          <ExpenseForm />
        </div>

        <div style={{ flex: 1 }}>
          {filteredExpenses.length === 0 ? (
            <p style={{ color: "#777", fontStyle: "italic" }}>
              No matching expense found.
            </p>
          ) : (
            filteredExpenses.map((expense) => (
              <IncomeItem
                key={expense._id}
                id={expense._id}
                title={expense.title}
                amount={expense.amount}
                date={expense.date}
                category={expense.category}
                description={expense.description}
                type={expense.type}
                deleteItem={deleteExpense}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const filterBarStyle = {
  display: "flex",
  alignItems: "center",
  gap: 16,
  padding: "14px 18px",
  background: "rgba(255,255,255,0.7)",
  borderRadius: 16,
};

const dateGroupStyle = {
  display: "flex",
  flexDirection: "column",
  gap: 4,
};

const dateInputStyle = {
  padding: "8px 12px",
  borderRadius: 10,
  border: "1px solid #ddd",
};

const arrowStyle = {
  fontSize: 18,
  color: "#999",
  marginTop: 16,
};

const clearBtnStyle = {
  marginLeft: "auto",
  padding: "8px 14px",
  borderRadius: 12,
  border: "none",
  background: "#ff5c5c",
  color: "#fff",
  cursor: "pointer",
};

const quickBtnRow = {
  display: "flex",
  gap: 10,
  marginTop: 12,
};

export default Expenses;
