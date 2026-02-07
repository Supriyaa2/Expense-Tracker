import React, { useState } from "react";
import styled from "styled-components";
import Button from "../Button/Button";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setError("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = async (e) => {
    e.preventDefault();
    const res = await login(form);
    if (res.ok) {
      window.location.href = "/";
    } else {
      setError(res.message);
    }
  };

  return (
    <AuthBox>
      <h2>Welcome Back 👋</h2>
      <p className="sub">Login to manage your finances</p>

      {error && <div className="error">{error}</div>}

      <form onSubmit={submit}>
        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        {/* 🔐 FORGOT PASSWORD LINK */}
        <p className="forgot">
          <Link to="/forgot-password">Forgot password?</Link>
        </p>

        <Button
          name="Login"
          bg="#4e7fff"
          bPad="12px"
          bRad="10px"
          color="#fff"
        />
      </form>

      <p className="switch">
        Don’t have an account? <Link to="/signup">Sign up</Link>
      </p>
    </AuthBox>
  );
};

const AuthBox = styled.div`
  max-width: 420px;
  margin: 80px auto;
  padding: 32px;
  background: #ffffff;
  border-radius: 18px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.08);
  text-align: center;

  h2 {
    margin-bottom: 6px;
    color: #222260;
  }

  .sub {
    color: #777;
    margin-bottom: 20px;
    font-size: 14px;
  }

  .error {
    background: #ffe6e6;
    color: #cc0000;
    padding: 8px;
    border-radius: 8px;
    margin-bottom: 12px;
    font-size: 14px;
  }

  form input {
    width: 100%;
    padding: 12px;
    margin-bottom: 14px;
    border-radius: 10px;
    border: 1px solid #ddd;
    font-size: 14px;
  }

  form input:focus {
    outline: none;
    border-color: #4e7fff;
  }

  .forgot {
    text-align: right;
    margin-bottom: 14px;
    font-size: 13px;
  }

  .forgot a {
    color: #4e7fff;
    font-weight: 500;
  }

  .switch {
    margin-top: 16px;
    font-size: 14px;
  }

  .switch a {
    color: #4e7fff;
    font-weight: 600;
  }
`;

export default Login;
