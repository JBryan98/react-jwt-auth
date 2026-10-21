import { queryOptions } from "@tanstack/react-query";
import { RoleService } from "../service/RoleService";

export const roleQueries = {
  all: ["roles"] as const,

  lists: () => [...roleQueries.all, "list"] as const,

  list: (params: URLSearchParams) =>
    queryOptions({
      queryKey: [...roleQueries.lists(), params.toString()],
      queryFn: () => RoleService.getRoles(params),
    }),
};
