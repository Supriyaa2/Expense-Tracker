import React, { useState } from "react";

const InvestmentForm = ({ addInvestment }) => {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
    startDate: "",
    maturityDate: "",
    annualReturn: ""
  });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Minimal client validation
    if (!form.title || !form.amount || !form.category || !form.startDate) {
      alert("Please fill title, amount, category and start date.");
      return;
    }

    const payload = {
      ...form,
      amount: Number(form.amount),
      annualReturn: form.annualReturn ? Number(form.annualReturn) : 0
    };

    addInvestment(payload);

    setForm({
      title: "",
      amount: "",
      category: "",
      startDate: "",
      maturityDate: "",
      annualReturn: ""
    });
  };

  return (
    <form onSubmit={handleSubmit} style={styles.card}>
      <h3 style={{ marginBottom: 8 }}>Add Investment</h3>

      <input name="title" value={form.title} onChange={handleChange} placeholder="Title e.g., SBI MF" style={styles.input} />
      <input name="amount" type="number" value={form.amount} onChange={handleChange} placeholder="Amount" style={styles.input} />
      <input name="category" value={form.category} onChange={handleChange} placeholder="Category e.g., Mutual Fund" style={styles.input} />
      <label style={styles.label}>Start Date</label>
      <input name="startDate" type="date" value={form.startDate} onChange={handleChange} style={styles.input} />
      <label style={styles.label}>Maturity Date (optional)</label>
      <input name="maturityDate" type="date" value={form.maturityDate} onChange={handleChange} style={styles.input} />
      <input name="annualReturn" type="number" value={form.annualReturn} onChange={handleChange} placeholder="Expected annual % (e.g., 8)" style={styles.input} />

      <button style={styles.btn} type="submit">Add Investment</button>
    </form>
  );
};

const styles = {
  card: { background: "#fff", padding: 16, borderRadius: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: 10 },
  input: { padding: 10, borderRadius: 8, border: "1px solid #ddd" },
  btn: { marginTop: 8, padding: 10, borderRadius: 8, background: "#222260", color: "white", border: "none", cursor: "pointer" },
  label: { fontSize: 12, color: "#555", marginTop: 6 }
};

export default InvestmentForm;
