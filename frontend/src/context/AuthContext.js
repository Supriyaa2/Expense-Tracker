import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthContext = createContext();

const BASE_URL = "http://localhost:5000/api/v1/auth";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔁 Load user on refresh (SAFE)
  useEffect(() => {
    const savedUser = sessionStorage.getItem("user");
    const token = sessionStorage.getItem("token");

    if (savedUser && token) {
      setUser(JSON.parse(savedUser));
    }

    setLoading(false);
  }, []);

  // 🔐 LOGIN
  const login = async (data) => {
    try {
      const res = await axios.post(`${BASE_URL}/login`, data);

      sessionStorage.setItem("token", res.data.token);
      sessionStorage.setItem("user", JSON.stringify(res.data.user));

      setUser(res.data.user);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        message: err.response?.data?.msg || "Login failed",
      };
    }
  };

  // 🔐 SIGNUP
  const signup = async (data) => {
    try {
      const res = await axios.post(`${BASE_URL}/signup`, data);

      sessionStorage.setItem("token", res.data.token);
      sessionStorage.setItem("user", JSON.stringify(res.data.user));

      setUser(res.data.user);
      return { ok: true };
    } catch (err) {
      return {
        ok: false,
        message: err.response?.data?.msg || "Signup failed",
      };
    }
  };

  // 🚪 LOGOUT (SECURE)
  const logout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
