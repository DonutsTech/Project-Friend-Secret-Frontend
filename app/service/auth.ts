import { ErrorMessage } from "../types/error";
import { RegisterUser } from "../types/register";
import { LoginUser } from "../types/lofin";
import api from "./config";

export async function login(body: LoginUser) {
  try {
    const { data } = await api.post("/login", body);

    return data;
  } catch (error) {
    const erro = error as ErrorMessage;
    throw erro;
  }
}

export async function register(body: RegisterUser) {
  try {
    const { data } = await api.post("/register", body);
    console.log(data);
    return data;
  } catch (error) {
    const erro = error as ErrorMessage;
    throw erro;
  }
}