import api from "./config";
import type { ErrorMessage } from "../types/error";

export async function sortearAmigoSecreto(token: string) {
  try {
    const { data } = await api.post("/secret-friend", JSON.stringify({}), {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return data;
  } catch (error) {
    const erro = error as ErrorMessage;
    throw erro;
  }
}