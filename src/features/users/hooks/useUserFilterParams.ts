import {
  parseAsArrayOf,
  parseAsBoolean,
  parseAsInteger,
  useQueryStates,
} from "nuqs";

/**
 * Hook que se encarga de manejar los search params dela URL
 */
export function useUserFilterParams() {
  const [filters, setFilters] = useQueryStates({
    active: parseAsBoolean,
    roleIds: parseAsArrayOf(parseAsInteger).withDefault([]),
  });

  const filtersAsQueryParams = new URLSearchParams();

  if (filters.active !== null) {
    filtersAsQueryParams.set("active", String(filters.active));
  }

  if (filters.roleIds.length > 0) {
    filtersAsQueryParams.set("roleIds", filters.roleIds.join(","));
  }

  return {
    filters,
    setFilters,
    filtersAsQueryParams,
  };
}
