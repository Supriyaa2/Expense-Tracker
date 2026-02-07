import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:5000/api/v1/auth/forgot-password",
        { email }
      );

      setMessage(res.data.msg);
    } catch (err) {
      setError(err.response?.data?.msg || "Something went wrong");
    }
  };

  return (
    <div style={styles.box}>
      <h2>Forgot Password</h2>
      <p style={styles.sub}>
        Enter your registered email to reset password
      </p>

      {message && <div style={styles.success}>{message}</div>}
      {error && <div style={styles.error}>{error}</div>}

      <form onSubmit={submit}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={styles.input}
        />

        <button style={styles.button}>Send Reset Link</button>
      </form>

      <p style={{ marginTop: 15 }}>
        <Link to="/login">Back to Login</Link>
      </p>
    </div>
  );
};

const styles = {
  box: {
    maxWidth: 420,
    margin: "90px auto",
    padding: 30,
    borderRadius: 18,
    background: "#fff",
    boxShadow: "0 15px 40px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
  sub: {
    fontSize: 14,
    color: "#666",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    padding: 12,
    borderRadius: 10,
    border: "1px solid #ccc",
    marginBottom: 14,
  },
  button: {
    width: "100%",
    padding: 12,
    borderRadius: 10,
    border: "none",
    background: "#4e7fff",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
  success: {
    background: "#e6fffa",
    color: "#067d68",
    padding: 10,
    borderRadius: 10,
    marginBottom: 12,
  },
  error: {
    background: "#ffe6e6",
    color: "#c0392b",
    padding: 10,
    borderRadius: 10,
    marginBottom: 12,
  },
};

export default ForgotPassword;
