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
    enabled: parseAsBoolean,
    roleIds: parseAsArrayOf(parseAsInteger).withDefault([]),
  });

  const filtersAsQueryParams = new URLSearchParams();

  if (filters.enabled !== null) {
    filtersAsQueryParams.set("enabled", String(filters.enabled));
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
