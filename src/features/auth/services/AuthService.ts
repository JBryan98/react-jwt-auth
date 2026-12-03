import { httpClient } from "../../../lib/axios/httpClient";
import type { LoginResponse, TokenResponse } from "../types/LoginResponse";

export const authService = {
  login: async (username: string, password: string) => {
    return httpClient.post<LoginResponse>(
      "/auth/login",
      {
        username,
        password,
      },
      {
        withCredentials: true,
      },
    );
  },

  logout: async () => {
    return httpClient.post<void>("/auth/logout", {}, { withCredentials: true });
  },

  refreshToken: async () => {
    return httpClient.post<TokenResponse>(
      "/auth/refresh-token",
      {},
      { withCredentials: true },
    );
  },
};
