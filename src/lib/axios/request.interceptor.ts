import type { AxiosInstance } from "axios";
import { useAuthStore } from "../../features/auth/store/useAuthStore";
import { isAuthEndpoint } from "./axios";

export const registerRequestInterceptor = (api: AxiosInstance) => {
  api.interceptors.request.use((config) => {
    if (isAuthEndpoint(config.url)) return config;

    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  });
};
