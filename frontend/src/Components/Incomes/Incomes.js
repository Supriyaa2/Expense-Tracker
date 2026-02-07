import React, { useEffect, useState } from "react";
import { useGlobalContext } from "../../context/globalContext";
import Form from "../Form/Form";
import IncomeItem from "../IncomeItem/IncomeItem";
import Search from "../Search/Search";

function Income() {
  const { incomes, getIncomes, deleteIncome, totalIncome } =
    useGlobalContext();

  const [search, setSearch] = useState("");

  useEffect(() => {
    if (getIncomes) getIncomes();
  }, [getIncomes]);

  /* 🔍 SEARCH FILTER */
  const filteredIncomes = incomes.filter(
    (it) =>
      it.title?.toLowerCase().includes(search.toLowerCase()) ||
      it.category?.toLowerCase().includes(search.toLowerCase()) ||
      it.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.outer}>
      <div style={styles.page}>
        <h1 style={styles.heading}>Incomes</h1>

        <h2 style={styles.total}>
          Total Income: <span>₹{totalIncome()}</span>
        </h2>

        {/* 🔍 SEARCH INPUT */}
        <Search
          value={search}
          onChange={setSearch}
          placeholder="Search income (title, category, description)..."
        />

        <div style={styles.grid}>
          {/* LEFT CARD – FORM */}
          <div style={styles.card}>
            <Form />
          </div>

          {/* RIGHT CARD – LIST */}
          <div style={styles.card}>
            <h2 style={styles.subHeading}>Income History</h2>

            {filteredIncomes.length === 0 ? (
              <p style={styles.empty}>No matching income found.</p>
            ) : (
              <div style={styles.list}>
                {filteredIncomes.map((income) => (
                  <IncomeItem
                    key={income._id}
                    id={income._id}
                    title={income.title}
                    description={income.description}
                    amount={income.amount}
                    date={income.date}
                    type={income.type}
                    category={income.category}
                    indicatorColor="var(--color-green)"
                    deleteItem={deleteIncome}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================= STYLES (UNCHANGED) ================= */

const styles = {
  outer: {
    padding: "20px",
    background: "#f7eef4",
    minHeight: "100vh",
  },

  page: {
    background: "rgba(255,255,255,0.6)",
    backdropFilter: "blur(12px)",
    borderRadius: "30px",
    padding: "30px",
    border: "2px solid rgba(255,255,255,0.5)",
    boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
  },

  heading: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#222260",
    marginBottom: "10px",
  },

  total: {
    fontSize: "22px",
    marginBottom: "25px",
    color: "#333",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "25px",
  },

  card: {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(10px)",
    borderRadius: "20px",
    padding: "25px",
    border: "1px solid rgba(255,255,255,0.6)",
    boxShadow: "0 4px 18px rgba(0,0,0,0.08)",
  },

  subHeading: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "15px",
    color: "#222",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  empty: {
    fontStyle: "italic",
    color: "#777",
  },
};

export default Income;
