// Detalles sobre esta práctica https://tkdodo.eu/blog/the-query-options-api

import { keepPreviousData, queryOptions } from "@tanstack/react-query";
import { UserService } from "../services/UserService";

export const userQueries = {
  all: ["users"] as const,

  lists: () => [...userQueries.all, "list"] as const,

  list: (params: URLSearchParams) =>
    queryOptions({
      queryKey: [...userQueries.lists(), params.toString()],
      queryFn: () => UserService.getUsers(params),
      placeholderData: keepPreviousData,
      throwOnError: true,
    }),

  details: () => [...userQueries.all, "detail"] as const,

  detail: (id: number) =>
    queryOptions({
      queryKey: [...userQueries.details(), id],
      queryFn: () => UserService.getUserById(id),
    }),
};
