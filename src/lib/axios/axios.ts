import axios from "axios";
import { useAuthStore } from "../../features/auth/store/useAuthStore";
import { ApiError } from "../../shared/errors/ApiError";

export const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  if (isAuthEndpoint(config.url)) return config;
  
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Errores del backend (4xx, 5xx)
    if (error.response) {
      const data = error.response.data;
      // Mapeo de errores a ApiError
      return Promise.reject(new ApiError(data));
    }

    // Se realizó la solicitud pero no se recibió respuesta del servidor (timeout, CORS, etc.)
    if (error.request) {
      return Promise.reject(
        new ApiError({
          status: 0,
          title: "Error de conexión",
          detail: "No se pudo conectar con el servidor.",
          code: "NETWORK_ERROR",
        }),
      );
    }

    // Errores de código en el cliente (configuración de Axios, etc.)
    // Se retorna el error original de javascript para que pueda ser manejado por el código que llama a la API
    return Promise.reject(error);
  },
);

const isAuthEndpoint = (url: string | undefined): boolean => {
  if (!url) return false;
  const cleanUrl = url.split("?")[0].replace(/\/+$/, "");
  return ["/auth/login", "/auth/refresh-token", "/auth/logout"].some(
    (endpoint) => cleanUrl.endsWith(endpoint),
  );
};
