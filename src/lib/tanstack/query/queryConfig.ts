import type { QueryClientConfig } from "@tanstack/react-query";
import { ApiError } from "../../../shared/errors/ApiError";

export const queryConfig: QueryClientConfig = {
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      refetchOnReconnect: true,
      retry: (failureCount, error) => {
        if (error instanceof ApiError) {
          const nonRetryableStatusCodes = [
            400, // Bad Request (e.g., requestvalidation error)
            401, // Unauthorized (e.g., invalid token)
            403, // Forbidden (e.g., access denied)
            404, // Not Found (e.g., resource doesn't exist)
            409, // Conflict (e.g., duplicate resource)
            422 // Unprocessable Entity (e.g., validation error)
          ];
          if (nonRetryableStatusCodes.includes(error.statusCode)) {
            return false; // No reintentar para estos códigos de estado
          }
        }
        return failureCount < 3; // Reintentar hasta 3 veces para otros errores
      },
    },
  },
};
