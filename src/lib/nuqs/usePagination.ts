import {
  createParser,
  parseAsIndex,
  useQueryStates
} from "nuqs";

const rowsPerPageOptions = [5, 10, 20, 30, 40, 50] as const;

const parseAsPageIndex = createParser<number>({
  // Recibe el valor de la URL y lo transforma a un número válido para pageIndex
  parse: (value) => {
    const parsed = parseAsIndex.parse(value);
    return parsed !== null && parsed >= 0 ? parsed : null;
  },
  // Recibe el valor de pageIndex y lo transforma a un string para la URL
  serialize: (value) => String(value + 1),
});

const parseAsPageSize = createParser<number>({
  parse: (value) => {
    const parsed = parseAsIndex.parse(value);

    return rowsPerPageOptions.some((size) => size === parsed) ? parsed : null;
  },
  serialize: (value) => String(value),
});

const paginationParsers = {
  pageIndex: parseAsPageIndex.withDefault(0),
  pageSize: parseAsPageSize.withDefault(10),
};

const paginationUrlKeys = {
  pageIndex: "page",
  pageSize: "size",
};

export function usePaginationSearchParams() {
  return useQueryStates(paginationParsers, {
    urlKeys: paginationUrlKeys,
  });
}
