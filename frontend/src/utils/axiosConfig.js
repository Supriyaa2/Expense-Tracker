// frontend/src/utils/axiosConfig.js
import axios from "axios";

const instance = axios.create({
  baseURL: "http://localhost:5000/api/v1",
  timeout: 10000,
});

instance.interceptors.request.use((cfg) => {
  const token = localStorage.getItem("token");
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default instance;
