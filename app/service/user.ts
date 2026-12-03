import api from "./config";
import type { ErrorMessage } from "../types/error";
import type { RegisterUser } from "../types/register";

export async function updateUser(id: string, body: RegisterUser, token: string) {
  try {
    const { data } = await api.put(`/users/${id}`, body, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return data;
  } catch (error) {
    const erro = error as ErrorMessage;
    throw erro;
  }
}

export async function getUserAll( token: string) {
  try {
    const { data } = await api.get(`/users`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return data;
  } catch (error) {
    const erro = error as ErrorMessage;
    throw erro;
  }
}

export async function me(token: string) {
  try {
    const { data } = await api.get(`/me`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return data;
  } catch (error) {
    const erro = error as ErrorMessage;
    throw erro;
  }
}

export async function deleteUser(id: string, token: string) {
  try {
    const { data } = await api.delete(`/users/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });
    return data;
  } catch (error) {
    const erro = error as ErrorMessage;
    throw erro;
  }
}