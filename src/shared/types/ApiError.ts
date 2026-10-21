export interface BackendErrorResponse {
  title: string;
  error: string; // Nombre del Enum ErrorCode (ej: BAD_CREDENTIALS, METHOD_ARGUMENT_NOT_VALID)
  detail?: string;
  validationErrors?: Record<string, string[]>;
}