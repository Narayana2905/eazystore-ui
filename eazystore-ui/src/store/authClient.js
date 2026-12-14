
import axios from "axios";

const authClient = axios.create({
  baseURL: import.meta.env.VITE_AUTH_API_URL,
  timeout: 10000,
});

authClient.interceptors.request.use((config) => {
  const jwtToken = localStorage.getItem("jwtToken");

  if (jwtToken) {
    config.headers.Authorization = `Bearer ${jwtToken}`;
  }

  return config;
});

export default authClient;
