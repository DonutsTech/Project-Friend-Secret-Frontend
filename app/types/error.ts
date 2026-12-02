export interface ErrorMessage {
  message: string;
  statusCode: number | undefined;
  logs?: string;
}