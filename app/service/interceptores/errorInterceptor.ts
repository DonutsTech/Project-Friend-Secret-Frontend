import { AxiosError } from "axios";
import { ErrorMessage } from "../../types/error";
import { formatError } from "../../utils";

export const errorInterceptor = async (
  error: AxiosError,
): Promise<ErrorMessage> => {
  const status = error.response?.status;
  const message = `O servidor está temporariamente indisponível. Tente novamente em alguns minutos ou entre em contato com o suporte.`;
  const code = status ?? 500;
  return Promise.reject(formatError(error, message, code));
};