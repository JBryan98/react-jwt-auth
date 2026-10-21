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
      const status = error.response.status;
      const data = error.response.data;
      // Mapeo de errores a ApiError
      return Promise.reject(new ApiError(data, status));
    }

    // Se realizó la solicitud pero no se recibió respuesta del servidor (timeout, CORS, etc.)
    if (error.request) {
      return Promise.reject(
        new ApiError(
          {
            title: "Error de conexión",
            error: "NETWORK_ERROR",
          },
          0,
        ),
      );
    }

    // Errores de código en el cliente (configuración de Axios, etc.)
    // Se retorna el error original de javascript para que pueda ser manejado por el código que llama a la API
    return Promise.reject(error);
  },
);
