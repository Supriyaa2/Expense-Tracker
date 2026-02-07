import React, { useContext, useState } from "react";
import API from "../api/axios";

const GlobalContext = React.createContext();

export const GlobalProvider = ({ children }) => {
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [recurring, setRecurring] = useState([]);
  const [investments, setInvestments] = useState([]);
  const [error, setError] = useState(null);

  // ================= INCOME =================
  const addIncome = async (income) => {
    try {
      await API.post("/add-income", income);
      getIncomes();
    } catch (err) {
      setError(err.response?.data?.msg || "Server Error");
    }
  };

  const getIncomes = async () => {
    const res = await API.get("/get-incomes");
    setIncomes(res.data || []);
  };

  const deleteIncome = async (id) => {
    await API.delete(`/delete-income/${id}`);
    getIncomes();
  };

  const totalIncome = () =>
    incomes.reduce((sum, income) => sum + income.amount, 0);

  // ================= EXPENSE =================
  const addExpense = async (expense) => {
  try {
    await API.post("/add-expense", expense);
    getExpenses();
  } catch (err) {
    setError(err.response?.data?.msg || "Failed to add expense");
  }
};

  const getExpenses = async () => {
  try {
    const response = await API.get("/get-expenses");
    setExpenses(response.data);
  } catch (err) {
    console.error("Get expenses error:", err.response?.data || err.message);
  }
};

  const deleteExpense = async (id) => {
  try {
    await API.delete(`/delete-expense/${id}`);
    getExpenses();
  } catch (err) {
    console.error("Delete expense error:", err.response?.data || err.message);
    setError("Failed to delete expense");
  }
};


  const totalExpenses = () =>
    expenses.reduce((sum, exp) => sum + exp.amount, 0);

  // ================= RECURRING =================
  const addRecurring = async (data) => {
    try {
      await API.post("/add-recurring", data);
      getRecurring();
    } catch (err) {
      setError(err.response?.data?.msg || "Server Error");
    }
  };

  const getRecurring = async () => {
    const res = await API.get("/get-recurring");
    setRecurring(res.data || []);
  };

  const deleteRecurring = async (id) => {
    await API.delete(`/delete-recurring/${id}`);
    getRecurring();
  };

  // ================= INVESTMENT =================
  const addInvestment = async (data) => {
    const payload = {
      ...data,
      amount: Number(data.amount),
      annualReturn: Number(data.annualReturn || 0),
    };

    try {
      await API.post("/add-investment", payload);
      getInvestments();
    } catch (err) {
      setError(err.response?.data?.msg || "Server Error");
    }
  };

  const getInvestments = async () => {
    const res = await API.get("/get-investments");
    setInvestments(res.data || []);
  };

  const deleteInvestment = async (id) => {
    await API.delete(`/delete-investment/${id}`);
    getInvestments();
  };

  // ================= OTHER =================
  const totalBalance = () => totalIncome() - totalExpenses();

  const transactionHistory = () => {
    const history = [...incomes, ...expenses];
    history.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );
    return history.slice(0, 3);
  };

  return (
    <GlobalContext.Provider
      value={{
        addIncome,
        getIncomes,
        incomes,
        deleteIncome,

        addExpense,
        getExpenses,
        expenses,
        deleteExpense,

        addRecurring,
        getRecurring,
        recurring,
        deleteRecurring,

        addInvestment,
        getInvestments,
        investments,
        deleteInvestment,

        totalIncome,
        totalExpenses,
        totalBalance,
        transactionHistory,

        error,
        setError,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => useContext(GlobalContext);
