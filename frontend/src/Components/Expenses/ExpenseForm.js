import React, { useState } from "react";
import styled from "styled-components";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { useGlobalContext } from "../../context/globalContext";
import Button from "../Button/Button";
import { plus } from "../../utils/Icons";

function ExpenseForm() {
  const { addExpense, error, setError } = useGlobalContext();
  const [inputState, setInputState] = useState({
    title: "",
    amount: "",
    date: "",
    category: "",
    description: "",
  });

  const { title, amount, date, category, description } = inputState;

  const handleInput = (name) => (e) => {
    setInputState({ ...inputState, [name]: e.target.value });
    setError("");
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const payload = {
    ...inputState,
    amount: Number(inputState.amount), 
  };

  addExpense(payload);

  setInputState({
    title: "",
    amount: "",
    date: "",
    category: "",
    description: "",
  });
};


  return (
    <FormStyled onSubmit={handleSubmit}>
      <h2 className="form-title">Add Expense</h2>

      {error && <p className="error">{error}</p>}

      <div className="input-control">
        <label>Title</label>
        <input
          type="text"
          value={title}
          placeholder="Expense Title"
          onChange={handleInput("title")}
        />
      </div>

      <div className="input-control">
        <label>Amount</label>
        <input
          type="text"
          value={amount}
          placeholder="Expense Amount"
          onChange={handleInput("amount")}
        />
      </div>

      <div className="input-control">
        <label>Date</label>
        <DatePicker
          placeholderText="Enter A Date"
          selected={date}
          dateFormat="dd/MM/yyyy"
          onChange={(date) => setInputState({ ...inputState, date })}
        />
      </div>

      <div className="input-control">
        <label>Category</label>
        <select
          required
          value={category}
          onChange={handleInput("category")}
        >
          <option value="" disabled>Select Option</option>
          <option value="education">Education</option>
          <option value="groceries">Groceries</option>
          <option value="health">Health</option>
          <option value="subscriptions">Subscriptions</option>
          <option value="takeaways">Takeaways</option>
          <option value="clothing">Clothing</option>
          <option value="travelling">Travelling</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="input-control">
        <label>Description</label>
        <textarea
          rows="4"
          value={description}
          placeholder="Add a reference"
          onChange={handleInput("description")}
        />
      </div>

      <div className="submit-btn">
        <Button
          name="Add Expense"
          icon={plus}
          bPad=".9rem 1.8rem"
          bRad="14px"
          bg="var(--color-accent)"
          color="#fff"
        />
      </div>
    </FormStyled>
  );
}

const FormStyled = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.4rem;
  padding: 25px;
  background: rgba(255,255,255,0.7);
  backdrop-filter: blur(10px);
  border-radius: 20px;
  border: 1px solid rgba(255,255,255,0.6);
  box-shadow: 0 4px 18px rgba(0,0,0,0.08);

  .form-title {
    text-align: center;
    font-size: 24px;
    font-weight: 700;
    color: #222260;
  }

  label {
    font-size: 14px;
    font-weight: 600;
  }

  .input-control {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  input, textarea, select {
    padding: 12px;
    border-radius: 10px;
    border: 1px solid #ccc;
    font-size: 15px;
  }

  .error {
    background: #ffe1e1;
    color: #c0392b;
    padding: 10px;
    border-radius: 10px;
    text-align: center;
  }

  .submit-btn {
    display: flex;
    justify-content: center;
    margin-top: 10px;
  }
`;

export default ExpenseForm;
