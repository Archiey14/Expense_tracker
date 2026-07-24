import axios from "axios";
import { BASE_URL } from "./apiPaths";

// single axios instance so every request shares the same base URL and timeout
const axiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// attach the JWT token to every outgoing request automatically
// so we don't have to remember to add it in each individual call
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
