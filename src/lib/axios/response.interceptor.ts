import { HttpStatusCode, isAxiosError, type AxiosInstance } from "axios";
import { useAuthStore } from "../../features/auth";
import type { TokenResponse } from "../../features/auth/types/LoginResponse";
import { ApiError } from "../../shared/errors/ApiError";
import { isAuthEndpoint } from "./axios";

declare module "axios" {
  interface InternalAxiosRequestConfig {
    _alreadyRetried?: boolean;
  }
}

type WaitingRequest = {
  resolve: (newAccessToken: string) => void;
  reject: (error: unknown) => void;
};

export const registerResponseInterceptor = (api: AxiosInstance) => {
  let isCurrentlyRefreshing = false;
  let requestWaitingForRefresh: WaitingRequest[] = [];

  const resolveWaitingRequests = (accessToken: string): void => {
    const waitingRequests = requestWaitingForRefresh;
    requestWaitingForRefresh = [];

    waitingRequests.forEach(({ resolve }) => resolve(accessToken));
  };

  const rejectWaitingRequests = (error: unknown): void => {
    const waitingRequests = requestWaitingForRefresh;
    requestWaitingForRefresh = [];

    waitingRequests.forEach(({ reject }) => reject(error));
  };

  const forceLogoutCallback = () => {
    useAuthStore.getState().logout();
    // Nota: El usuario es redirigido al login automáticamente gracias al componente ProtectedRoute.
    // No se espera a que la solicitud de cierre de sesión se complete, ya que no es crítico para la experiencia del usuario.
    void api
      .post("/auth/logout", {}, { withCredentials: true })
      .catch((error) =>
        console.error("Error al cerrar la sesión en el servidor.", error),
      );
  };

  api.interceptors.response.use(
    (response) => response,
    async (error) => {
      // Verificar si el error es de Axios
      if (!isAxiosError(error)) {
        return Promise.reject(error);
      }

      const failedRequest = error.config;

      // Si no hay respuesta del servidor, es un error de red o de CORS
      if (!error.response) {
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
        return Promise.reject(error);
      }

      if (!failedRequest) {
        return Promise.reject(error);
      }

      // Determinar si se debe intentar renovar el token de acceso
      const apiError = new ApiError(error.response.data);
      const shouldRefreshToken =
        error.response.status === HttpStatusCode.Unauthorized &&
        apiError.code === "EXPIRED_JWT";
      const alreadyRetried = failedRequest._alreadyRetried === true;
      const isExemptedFromRefresh = isAuthEndpoint(failedRequest.url);

      if (!shouldRefreshToken || alreadyRetried || isExemptedFromRefresh) {
        return Promise.reject(apiError);
      }

      // Si ya existe un intento de renovación en curso, esperar a que se complete y luego reintentar la solicitud original.
      if (isCurrentlyRefreshing) {
        return new Promise<string>((resolve, reject) => {
          requestWaitingForRefresh.push({ resolve, reject });
        }).then((newAccessToken) => {
          failedRequest.headers.set(
            "Authorization",
            `Bearer ${newAccessToken}`,
          );

          return api(failedRequest);
        });
      }

      // Renovar el token de acceso
      isCurrentlyRefreshing = true;

      let newAccessToken: string;

      try {
        const { data } = await api.post<TokenResponse>(
          "/auth/refresh-token",
          {},
          { withCredentials: true },
        );

        newAccessToken = data.accessToken;

        useAuthStore.getState().setToken(newAccessToken);

        resolveWaitingRequests(newAccessToken);
      } catch (refreshError) {
        console.log("refreshError", refreshError);
        rejectWaitingRequests(refreshError);

        if (
          refreshError instanceof ApiError &&
          refreshError.status === HttpStatusCode.Unauthorized
        ) {
          forceLogoutCallback();
        }

        return Promise.reject(refreshError);
      } finally {
        isCurrentlyRefreshing = false;
      }

      // 6. Reintentar la solicitud original con el nuevo token.
      failedRequest.headers.set("Authorization", `Bearer ${newAccessToken}`);

      return api(failedRequest);
    },
  );
};
