import type { ErrorMessage } from "../types/error";

export function formatError(
  error: any,
  userMessage: string,
  statusCode: number,
): ErrorMessage {
  return {
    message: userMessage,
    statusCode: statusCode,
    logs:
      (error?.response?.data && (error.response.data as any).message) ||
      error?.message ||
      String(error),
  };
}