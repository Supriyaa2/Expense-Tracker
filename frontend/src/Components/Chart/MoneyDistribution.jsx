import React, { useState } from "react";
import styled from "styled-components";
import { Doughnut } from "react-chartjs-2";
import { useGlobalContext } from "../../context/globalContext";
import {
  Chart as ChartJs,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

ChartJs.register(ArcElement, Tooltip, Legend);

function MoneyDistribution() {
  const { incomes, expenses, investments } = useGlobalContext();
  const [filter, setFilter] = useState("income");

  const getData = () => {
    let labels = [];
    let values = [];

    if (filter === "income") {
      labels = incomes.map(i => i.title);
      values = incomes.map(i => i.amount);
    }

    if (filter === "expense") {
      labels = expenses.map(e => e.title);
      values = expenses.map(e => e.amount);
    }

    if (filter === "investment") {
      labels = investments.map(inv => inv.title);
      values = investments.map(inv => inv.amount);
    }

    const total = values.reduce((a, b) => a + b, 0);

    return {
      total,
      chart: {
        labels,
        datasets: [
          {
            data: values,
            backgroundColor: [
              "#4CAF50",
              "#FF9800",
              "#2196F3",
              "#E91E63",
              "#9C27B0",
              "#00BCD4",
              "#FFC107",
              "#795548"
            ],
            borderWidth: 2,
            cutout: "70%", // 🔥 DONUT
          },
        ],
      },
    };
  };

  const { total, chart } = getData();

  return (
    <MoneyStyled>
      <div className="filter-buttons">
        <button
          className={filter === "income" ? "active" : ""}
          onClick={() => setFilter("income")}
        >
          Income
        </button>

        <button
          className={filter === "expense" ? "active" : ""}
          onClick={() => setFilter("expense")}
        >
          Expense
        </button>

        <button
          className={filter === "investment" ? "active" : ""}
          onClick={() => setFilter("investment")}
        >
          Investment
        </button>
      </div>

      <div className="donut-wrapper">
        <Doughnut
          data={chart}
          options={{
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                position: "bottom",
                labels: {
                  boxWidth: 12,
                  padding: 14,
                },
              },
            },
          }}
        />

        {/* 🔢 CENTER TOTAL */}
        <div className="center-text">
          <p className="label">Total</p>
          <p className="amount">₹ {total}</p>
        </div>
      </div>
    </MoneyStyled>
  );
}

/* ================= STYLES ================= */

const MoneyStyled = styled.div`
  height: 380px;
  background: #FCF6F9;
  padding: 1.2rem;
  border-radius: 20px;
  border: 2px solid #fff;
  box-shadow: 0px 1px 15px rgba(0,0,0,0.06);
  display: flex;
  flex-direction: column;

  .filter-buttons {
    display: flex;
    gap: 0.6rem;
    margin-bottom: 0.8rem;

    button {
      padding: 6px 14px;
      border-radius: 12px;
      border: none;
      cursor: pointer;
      background: #ddd;
      font-size: 0.85rem;
      transition: 0.3s;

      &.active {
        background: #4CAF50;
        color: white;
      }
    }
  }

  .donut-wrapper {
    position: relative;
    flex: 1;
    min-height: 280px;
  }

  .center-text {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    pointer-events: none;
  }

  .center-text .label {
    font-size: 0.85rem;
    color: #666;
  }

  .center-text .amount {
    font-size: 1.4rem;
    font-weight: 700;
    color: #222260;
  }
`;

export default MoneyDistribution;
