import axios from "axios";

export const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export const ASSET_BASE_URL = API_BASE_URL.replace(/\/api\/?$/, "");

export const assetUrl = (path) => {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${ASSET_BASE_URL}${path}`;
};

const http = axios.create({
  baseURL: API_BASE_URL
});

http.interceptors.request.use((config) => {
  const token = localStorage.getItem("smpn3_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default http;
