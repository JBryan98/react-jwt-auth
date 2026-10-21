import { ApiError } from "./ApiError";

export const handleApiError = (error: unknown, onError: (message: string) => void) => {
  const message = getApiErrorMessage(error);
  onError(message);
};


export const getApiErrorMessage = (error: unknown): string => {
  console.error(JSON.stringify(error, null, 2));  
  let message = "";
  if (error instanceof ApiError) {
    switch (error.code) {
      case "METHOD_ARGUMENT_NOT_VALID":
        message = "La solicitud contiene errores de validación. Por favor, verifica los datos ingresados.";
        break;
      case "DUPLICATED_USERNAME":
        message = "El nombre de usuario ya está en uso. Por favor, elige otro.";
        break;
      case "USER_NOT_FOUND":
        message = "El usuario no fue encontrado.";
        break;  
      case "BAD_CREDENTIALS":
        message = "Credenciales inválidas. Por favor, verifica tu usuario y contraseña.";
        break;
      case "ACCESS_DENIED":
        message = "Acceso denegado. Por favor, inicia sesión nuevamente.";
        break;
      case "INTERNAL_SERVER_ERROR":
        message = "Hubo un error inesperado en el servidor. Por favor, intenta nuevamente más tarde o contacta con el administrador.";
        break;
      case "EXPIRED_JWT":
        message = "Tu sesión ha expirado. Por favor, inicia sesión nuevamente.";
        break;
      case "INVALID_JWT":
        message = "Token inválido. Por favor, inicia sesión nuevamente.";
        break;
      case "NETWORK_ERROR":
        message = error.detail!;
        break;
    }
  } else {
    message = "Ocurrió un error inesperado. Por favor, intenta nuevamente más tarde o contacta con el administrador.";
  }
  return message;
}