import React, { useEffect } from 'react';
import styled from 'styled-components';
import { useGlobalContext } from '../../context/globalContext';
import History from '../../History/History';
import { InnerLayout } from '../../styles/Layouts';
import Chart from '../Chart/Chart';
import MoneyDistribution from '../Chart/MoneyDistribution';

function Dashboard() {
  const {
    totalExpenses,
    incomes,
    expenses,
    totalIncome,
    totalBalance,
    getIncomes,
    getExpenses
  } = useGlobalContext();

  useEffect(() => {
    getIncomes();
    getExpenses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <DashboardStyled>
      <InnerLayout>
        <h1>All Transactions</h1>

        <div className="stats-con">

          {/* LEFT SIDE */}
          <div className="left-con">

            {/* LINE CHART */}
            <div className="line-chart">
              <Chart />
            </div>

            {/* PIE + AMOUNTS */}
            <div className="bottom-widgets">

              {/* 🔵 PIE CHART (BIGGER) */}
              <div className="pie-chart">
                <MoneyDistribution />
              </div>

              {/* 💰 SMALLER AMOUNT CARDS */}
              <div className="amount-con">
                <div>
                  <h4>Income</h4>
                  <p>₹ {totalIncome()}</p>
                </div>

                <div>
                  <h4>Expense</h4>
                  <p>₹ {totalExpenses()}</p>
                </div>

                <div className="balance">
                  <h4>Balance</h4>
                  <p>₹ {totalBalance()}</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="right-con">
            <History />

            <div className="salary-box">
              <h4>Min Income</h4>
              <p>₹ {incomes.length ? Math.min(...incomes.map(i => i.amount)) : 0}</p>
            </div>

            <div className="salary-box">
              <h4>Max Income</h4>
              <p>₹ {incomes.length ? Math.max(...incomes.map(i => i.amount)) : 0}</p>
            </div>

            <div className="salary-box">
              <h4>Min Expense</h4>
              <p>₹ {expenses.length ? Math.min(...expenses.map(e => e.amount)) : 0}</p>
            </div>

            <div className="salary-box">
              <h4>Max Expense</h4>
              <p>₹ {expenses.length ? Math.max(...expenses.map(e => e.amount)) : 0}</p>
            </div>
          </div>

        </div>
      </InnerLayout>
    </DashboardStyled>
  );
}

/* ================= STYLES (UPDATED UI ONLY) ================= */

const DashboardStyled = styled.div`
  h1 {
    font-size: 1.5rem;
    margin-bottom: 1rem;
  }

  .stats-con {
    display: grid;
    grid-template-columns: 3fr 1.3fr;
    gap: 1.5rem;
    align-items: start;
  }

  .left-con {
    display: flex;
    flex-direction: column;
    gap: 1.2rem;
  }

  /* 📈 LINE CHART */
  .line-chart {
    height: 260px;
  }

  /* 🔽 BOTTOM SECTION */
  .bottom-widgets {
    display: grid;
    grid-template-columns: 2fr 1.5fr; /* PIE BIGGER */
    gap: 1.2rem;
    align-items: stretch;
  }

  /* 🟢 PIE CHART CONTAINER */
  .pie-chart {
    background: #FCF6F9;
    border-radius: 20px;
    padding: 1.5rem;
    min-height: 320px;   /* ✅ MAKES PIE BIG */
    display: flex;
    align-items: center;
    justify-content: center;
  }

  /* 💰 AMOUNT CARDS (SMALLER) */
  .amount-con {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: .7rem;
  }

  .amount-con div {
    background: #FCF6F9;
    border-radius: 14px;
    padding: .6rem;
  }

  .amount-con h4 {
    font-size: .85rem;
    margin-bottom: .2rem;
  }

  .amount-con p {
    font-size: 1.4rem;   /* ⬇ SMALLER */
    font-weight: 700;
  }

  .balance {
    grid-column: span 2;
    text-align: center;
  }

  .balance p {
    color: var(--color-green);
    font-size: 1.8rem;   /* ⬇ SMALLER */
  }

  /* 📜 RIGHT SIDE */
  .right-con {
    display: flex;
    flex-direction: column;
    gap: .7rem;
  }

  .salary-box {
    background: #FCF6F9;
    border-radius: 14px;
    padding: .6rem;
  }

  .salary-box h4 {
    font-size: .85rem;
  }

  .salary-box p {
    font-size: 1.1rem;
    font-weight: 600;
  }
`;

export default Dashboard;
