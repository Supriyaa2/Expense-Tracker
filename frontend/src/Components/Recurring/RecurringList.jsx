import React from "react";
import { getCategoryIcon } from "../../utils/categoryIcon";
import Button from "../Button/Button";
import { trash } from "../../utils/Icons";

const RecurringList = ({ recurring, deleteRecurring }) => {
  return (
    <>
      <h2 style={styles.heading}>Active Recurring Rules</h2>

      {recurring.length === 0 ? (
        <p style={styles.empty}>No recurring rules added yet.</p>
      ) : (
        <div style={styles.list}>
          {recurring.map((item) => (
            <div key={item._id} style={styles.item}>

              {/* ICON */}
              <div style={styles.icon}>
                {getCategoryIcon(item.category, item.type)}
              </div>

              {/* CONTENT */}
              <div style={styles.left}>
                <h3 style={styles.title}>{item.title}</h3>

                <p style={styles.text}>
                  <span style={styles.badge}>{item.type}</span> •{" "}
                  {item.frequency.toUpperCase()}
                </p>

                <p style={styles.text}>
                  Amount: <strong>₹{item.amount}</strong>
                </p>

                <p style={styles.date}>
                  Next run: <strong>{item.nextDate?.split("T")[0]}</strong>
                </p>
              </div>

              {/* DELETE BUTTON (SAME AS INCOME) */}
              <div style={styles.btnCon}>
                <Button
                  icon={trash}
                  bPad="0.8rem"
                  bRad="50%"
                  bg="var(--primary-color)"
                  color="#fff"
                  iColor="#fff"
                  hColor="var(--color-green)"
                  onClick={() => deleteRecurring(item._id)}
                />
              </div>

            </div>
          ))}
        </div>
      )}
    </>
  );
};

const styles = {
  heading: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#222",
    marginBottom: "15px",
  },

  list: {
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  item: {
    background: "rgba(255,255,255,0.7)",
    backdropFilter: "blur(6px)",
    borderRadius: "16px",
    padding: "18px",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    border: "1px solid rgba(255,255,255,0.6)",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },

  icon: {
    width: "50px",
    height: "50px",
    borderRadius: "12px",
    background: "#f5f5ff",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "22px",
    flexShrink: 0,
  },

  left: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: "6px",
  },

  title: {
    fontSize: "18px",
    fontWeight: "600",
  },

  text: {
    fontSize: "14px",
    color: "#555",
  },

  badge: {
    padding: "4px 8px",
    borderRadius: "8px",
    background: "#222260",
    color: "white",
    fontSize: "12px",
    textTransform: "uppercase",
  },

  date: {
    fontSize: "13px",
    color: "#444",
  },

  empty: {
    fontStyle: "italic",
    color: "#777",
    padding: "10px 0",
  },

  btnCon: {
    display: "flex",
    alignItems: "center",
  },
};

export default RecurringList;
