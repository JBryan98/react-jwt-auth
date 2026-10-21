import type { BackendErrorResponse } from "../types/ApiError";

export class ApiError extends Error {
  public readonly code: string;
  public readonly title: string;
  public readonly statusCode: number;
  public readonly detail?: string;
  public readonly validationErrors?: Record<string, string[]>;

  constructor(payload: BackendErrorResponse, statusCode: number) {
    const errorMessage = ApiError.handleErrorMessage(payload.error);
    // Se pasa el mensaje de error al constructor de Error para que pueda ser manejado desde el código que llama a la API, y también se puede mostrar en la UI.
    super(errorMessage);
    this.name = "ApiError";
    this.title = payload.title;
    this.code = payload.error;
    this.statusCode = statusCode;
    this.detail = payload.detail;
    this.validationErrors = payload.validationErrors;
  }

  private static handleErrorMessage(code: string): string {
    switch (code) {
      case "METHOD_ARGUMENT_NOT_VALID":
        return "La solicitud contiene errores de validación. Por favor, verifica los datos ingresados.";
      case "DUPLICATED_USERNAME":
        return "El nombre de usuario ya está en uso. Por favor, elige otro.";
      case "USER_NOT_FOUND":
        return "El usuario no fue encontrado.";
      case "BAD_CREDENTIALS":
        return "Credenciales inválidas. Por favor, verifica tu usuario y contraseña.";
      case "ACCESS_DENIED":
        return "Acceso denegado. Por favor, inicia sesión nuevamente.";
      case "INTERNAL_SERVER_ERROR":
        return "Hubo un error inesperado en el servidor. Por favor, intenta nuevamente más tarde o contacta con el administrador.";
      case "EXPIRED_JWT":
        return "Tu sesión ha expirado. Por favor, inicia sesión nuevamente.";
      case "INVALID_JWT":
        return "Token inválido. Por favor, inicia sesión nuevamente.";
      case "NETWORK_ERROR":
        return "No se pudo conectar con el servidor.";
      case "ENTITY_NOT_FOUND":
        return "El recurso solicitado no fue encontrado.";
      default:
        return "Hubo un error inesperado. Por favor, intenta nuevamente más tarde o contacta con el administrador.";
    }
  }
}
