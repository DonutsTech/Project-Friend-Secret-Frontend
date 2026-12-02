import api from "./config";
import type { ErrorMessage } from "../types/error";

export async function sortearAmigoSecreto() {
  try {
    const { data } = await api.post("/secret-friend");
    return data;
  } catch (error) {
    const erro = error as ErrorMessage;
    throw erro;
  }
}