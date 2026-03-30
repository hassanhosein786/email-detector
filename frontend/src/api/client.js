import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api"
});

export async function analyzeEmail(formData) {
  const response = await api.post("/analyze", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
  return response.data;
}

export async function fetchHistory(params = {}) {
  const response = await api.get("/history", { params });
  return response.data;
}

export async function fetchStats() {
  const response = await api.get("/stats");
  return response.data;
}

export default api;

