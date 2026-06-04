import axios from "axios";

const Https = axios.create({
  baseURL:
    "https://admin-moderator-backend-staging.up.railway.app/api",
  headers: {
    "Content-Type": "application/json",
  },
});

Https.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default Https;