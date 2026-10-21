import { httpClient } from "../../../lib/axios/httpClient";
import type { PaginatedResponse } from "../../../shared/types/PaginatedApiResponse";
import type {
  CreateUserForm,
  UpdateUserForm,
} from "../schemas/createUpdateUserSchema";
import type { AdminChangePasswordForm } from "../schemas/updateUserPasswordSchema";
import type { User } from "../types/User";

export const UserService = {
  getUsers: async (params: URLSearchParams): Promise<PaginatedResponse<User>> => {
    return httpClient.get("/users", { params });
  },

  getUserById: async (id: number): Promise<User> => {
    return httpClient.get(`/users/${id}`);
  },

  createUser: async (data: CreateUserForm): Promise<User> => {
    return httpClient.post("/users", data);
  },

  updateUser: async (id: number, data: UpdateUserForm): Promise<User> => {
    return httpClient.put(`/users/${id}`, data);
  },

  changePassword: async (id: number, data: AdminChangePasswordForm): Promise<void> => {
    return httpClient.patch(`/users/${id}/change-password`, data);
  },

  deleteUser: async (id: number): Promise<void> => {
    return httpClient.delete(`/users/${id}`);
  },
};
