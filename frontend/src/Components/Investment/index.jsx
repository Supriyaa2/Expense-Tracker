import React, { useEffect } from "react";
import { useGlobalContext } from "../../context/globalContext";
import InvestmentForm from "./InvestmentForm";
import InvestmentList from "./InvestmentList";

const Investment = ({ addInvestment, getInvestments, deleteInvestment, investments }) => {
  // if using props from App.js pass, else use context below:
  const ctx = useGlobalContext();
  const add = addInvestment || ctx.addInvestment;
  const get = getInvestments || ctx.getInvestments;
  const del = deleteInvestment || ctx.deleteInvestment;
  const items = investments || ctx.investments || [];

  useEffect(() => {
    if (get) get();
  }, []);

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>Investments</h1>
      <div style={styles.grid}>
        <div style={styles.left}>
          <InvestmentForm addInvestment={add} />
        </div>
        <div style={styles.right}>
          <InvestmentList investments={items} deleteInvestment={del} />
        </div>
      </div>
    </div>
  );
};

const styles = {
  page: { padding: 20 },
  heading: { fontSize: 28, color: "#222260", marginBottom: 16 },
  grid: { display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 20 },
  left: {},
  right: {},
};

export default Investment;
