import React, { useState } from "react";

const RecurringForm = ({ addRecurring, error }) => {
  const [data, setData] = useState({
    title: "",
    amount: "",
    category: "",
    frequency: "",
    type: "income",
    nextDate: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();

    const fixedData = {
      ...data,
      amount: Number(data.amount),
    };

    addRecurring(fixedData);

    setData({
      title: "",
      amount: "",
      category: "",
      frequency: "",
      type: "income",
      nextDate: "",
    });
  };

  return (
    <form style={styles.form} onSubmit={submit}>
      <h2 style={styles.title}>Add Recurring Rule</h2>

      {error && <p style={styles.error}>{error}</p>}

      <div style={styles.field}>
        <label style={styles.label}>Title</label>
        <input
          name="title"
          value={data.title}
          onChange={handleChange}
          placeholder="e.g., Electricity Bill"
          style={styles.input}
          required
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Amount</label>
        <input
          name="amount"
          type="number"
          value={data.amount}
          onChange={handleChange}
          placeholder="e.g., 1200"
          style={styles.input}
          required
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Category</label>
        <input
          name="category"
          value={data.category}
          onChange={handleChange}
          placeholder="e.g., Utilities"
          style={styles.input}
          required
        />
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Frequency</label>
        <select
          name="frequency"
          value={data.frequency}
          onChange={handleChange}
          style={styles.select}
          required
        >
          <option value="">Select</option>
          <option value="daily">Daily</option>
          <option value="weekly">Weekly</option>
          <option value="monthly">Monthly</option>
        </select>
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Type</label>
        <select
          name="type"
          value={data.type}
          onChange={handleChange}
          style={styles.select}
        >
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
      </div>

      <div style={styles.field}>
        <label style={styles.label}>Next Run Date</label>
        <input
          type="date"
          name="nextDate"
          value={data.nextDate}
          onChange={handleChange}
          style={styles.input}
          required
        />
      </div>

      <button style={styles.submitBtn}>Add Recurring</button>
    </form>
  );
};

const styles = {
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    padding: "20px",
    background: "white",
    borderRadius: "16px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
  },
  title: {
    fontSize: "24px",
    fontWeight: "700",
    textAlign: "center",
    color: "#222260",
    marginBottom: "10px",
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },
  label: {
    fontWeight: "600",
    color: "#333",
  },
  input: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  select: {
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    fontSize: "15px",
  },
  error: {
    padding: "10px",
    background: "#ffdddd",
    color: "#ff3333",
    borderRadius: "8px",
    textAlign: "center",
  },
  submitBtn: {
    padding: "14px",
    background: "#222260",
    color: "white",
    fontWeight: "700",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    marginTop: "10px",
    fontSize: "16px",
    transition: "0.2s",
  },
};

export default RecurringForm;
