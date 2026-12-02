import axios, { AxiosInstance } from "axios";
import { errorInterceptor, responseInterceptor } from "./interceptores";

const api: AxiosInstance = axios.create({
  baseURL: "http://localhost:3000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.response.use(
  (response) => responseInterceptor(response),
  (error) => errorInterceptor(error),
);

export default api;