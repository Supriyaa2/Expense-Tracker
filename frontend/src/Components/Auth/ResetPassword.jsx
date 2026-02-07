import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import axios from "axios";

const ResetPassword = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      const res = await axios.post(
        `http://localhost:5000/api/v1/auth/reset-password/${token}`,
        { password }
      );

      setMessage(res.data.msg);

      // Redirect to login after success
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      setError(err.response?.data?.msg || "Invalid or expired link");
    }
  };

  return (
    <div style={styles.box}>
      <h2>Reset Password</h2>
      <p style={styles.sub}>Enter your new password</p>

      {message && <div style={styles.success}>{message}</div>}
      {error && <div style={styles.error}>{error}</div>}

      <form onSubmit={submit}>
        <input
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={styles.input}
        />

        <button style={styles.button}>Reset Password</button>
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

export default ResetPassword;
