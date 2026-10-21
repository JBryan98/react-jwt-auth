import { httpClient } from "../../../lib/axios/httpClient";
import type { LoginResponse } from "../types/LoginResponse";

export const authService = {
  login: async (username: string, password: string) => {
    return httpClient.post<LoginResponse>("/auth/login", {
      username,
      password,
    });
  },
};
