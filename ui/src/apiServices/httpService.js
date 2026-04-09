import axios from "axios";

// Assuming backend is at port 4000 based on previous context
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const httpService = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

httpService.interceptors.request.use(
  (config) => {
    // Add auth token if available (assuming it's stored in localStorage)
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

httpService.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle global errors (e.g., 401 Unauthorized -> Logout)
    if (error.response?.status === 401) {
      // redirect to login or clear token?
      if (typeof window !== "undefined") {
        // localStorage.removeItem("token");
        // window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

export default httpService;
