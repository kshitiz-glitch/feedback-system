// src/services/api.js
import axios from "axios";

// In production, frontend is served from backend (same origin)
// In development, backend runs on localhost:5000
const API = axios.create({
  baseURL: process.env.NODE_ENV === "production" ? "" : "http://localhost:5000",
});

// attach token automatically if present
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
