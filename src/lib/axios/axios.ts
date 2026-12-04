import axios from "axios";
import { registerRequestInterceptor } from "./request.interceptor";
import { registerResponseInterceptor } from "./response.interceptor";

declare module "axios" {
  interface InternalAxiosRequestConfig {
    _alreadyRetried?: boolean;
  }
}

export const api = axios.create({
  baseURL: import.meta.env.VITE_BACKEND_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

registerRequestInterceptor(api);
registerResponseInterceptor(api);

export const isAuthEndpoint = (url: string | undefined): boolean => {
  if (!url) return false;
  const cleanUrl = url.split("?")[0].replace(/\/+$/, "");
  return ["/auth/login", "/auth/refresh-token", "/auth/logout"].some(
    (endpoint) => cleanUrl.endsWith(endpoint),
  );
};
