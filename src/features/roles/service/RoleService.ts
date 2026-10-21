import { httpClient } from "../../../lib/axios/httpClient";
import type { PaginatedResponse } from "../../../shared/types/PaginatedApiResponse";
import type { Role } from "../type/Role";

export const RoleService = {
  getRoles: async (params: URLSearchParams): Promise<PaginatedResponse<Role>> => {
    return httpClient.get("/roles", {params});
  },
};
