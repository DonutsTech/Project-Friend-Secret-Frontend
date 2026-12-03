import axios, { AxiosInstance } from "axios";
import { errorInterceptor, responseInterceptor } from "./interceptores";

const api: AxiosInstance = axios.create({
  baseURL: "https://project-friend-secret-backend-3.onrender.com/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => responseInterceptor(response),
  (error) => errorInterceptor(error),
);

export default api;