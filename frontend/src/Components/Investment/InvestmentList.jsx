import React, { useState } from "react";
import Search from "../Search/Search";
import { getCategoryIcon } from "../../utils/categoryIcon";
import Button from "../Button/Button";
import { trash } from "../../utils/Icons";

function yearsBetween(start, end) {
  const s = new Date(start);
  const e = end ? new Date(end) : new Date();
  return Math.max(0, (e - s) / (1000 * 60 * 60 * 24 * 365.25));
}

function estimatedValue(principal, annualPct, years) {
  if (!annualPct) return principal;
  return principal * Math.pow(1 + annualPct / 100, years);
}

const InvestmentList = ({ investments = [], deleteInvestment }) => {
  const [search, setSearch] = useState("");

  const filteredInvestments = investments.filter(
    (it) =>
      it.title?.toLowerCase().includes(search.toLowerCase()) ||
      it.category?.toLowerCase().includes(search.toLowerCase()) ||
      it.description?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <Search
        value={search}
        onChange={setSearch}
        placeholder="Search investment (title, category, description)..."
      />

      {filteredInvestments.length === 0 ? (
        <p style={{ color: "#777", fontStyle: "italic" }}>
          No matching investment found.
        </p>
      ) : (
        filteredInvestments.map((it) => {
          const yrs = yearsBetween(it.startDate, it.maturityDate);
          const est = Math.round(
            estimatedValue(it.amount || 0, it.annualReturn || 0, yrs)
          );

          return (
            <div
              key={it._id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 15,
                marginBottom: 15,
                padding: 16,
                borderRadius: 16,
                background: "rgba(255,255,255,0.7)",
                border: "1px solid rgba(255,255,255,0.6)",
              }}
            >
              <div style={{ fontSize: 22 }}>
                {getCategoryIcon(it.category)}
              </div>

              <div style={{ flex: 1 }}>
                <h4 style={{ margin: 0 }}>{it.title}</h4>
                <p style={{ margin: "4px 0" }}>Invested: ₹{it.amount}</p>
                <p style={{ margin: 0, fontSize: 13, color: "#555" }}>
                  Estimated value: ₹{est}
                </p>
              </div>

              <Button
                icon={trash}
                bPad="0.8rem"
                bRad="50%"
                bg="var(--primary-color)"
                color="#fff"
                onClick={() => deleteInvestment(it._id)}
              />
            </div>
          );
        })
      )}
    </div>
  );
};

export default InvestmentList;
