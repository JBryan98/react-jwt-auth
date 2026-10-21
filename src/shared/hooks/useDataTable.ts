import { type SortingState } from "@tanstack/react-table";
import {
  parseAsArrayOf,
  parseAsString,
  useQueryState,
  useQueryStates,
} from "nuqs";
import { type ChangeEvent, type MouseEvent } from "react";
import { usePaginationSearchParams } from "../../lib/nuqs/usePagination";

export const useDataTable = () => {
  // Pagination state
  const [pagination, setPagination] = usePaginationSearchParams();

  const onPageChange = (
    _: MouseEvent<HTMLButtonElement> | null,
    page: number,
  ) => {
    setPagination((prev) => ({ ...prev, pageIndex: page }));
  };

  const onRowsPerPageChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement, Element>,
  ) => {
    const pageSize = Number(event.target.value);
    setPagination({ pageIndex: 0, pageSize }); // Resetear a la página 0 al cambiar el tamaño de página
  };

  const resetPageIndex = () => {
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  //————————————————————————————————————————————————————————————————————————————————————————————————————————
  // Sorting state
  const [sortParam, setSortParam] = useQueryStates({
    sort: parseAsArrayOf(parseAsString).withDefault([]),
  });

  const sorting: SortingState = (sortParam.sort || []).map((s) => {
    const [id, desc] = s.split(",");
    return { id: id || "", desc: desc === "desc" };
  });

  const setSorting = (updater: any) => {
    const nextSorting: SortingState =
      typeof updater === "function" ? updater(sorting) : updater;

    // Convertimos SortingState a array de strings estilo ["id,asc", "name,desc"]
    const formattedSort = nextSorting.map(
      (s) => `${s.id},${s.desc ? "desc" : "asc"}`,
    );

    setSortParam({ sort: formattedSort });
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  //————————————————————————————————————————————————————————————————————————————————————————————————————————
  // Global filter state
  const [globalFilter, setGlobalFilterState] = useQueryState(
    "referencia",
    parseAsString.withDefault(""),
  );

  const setGlobalFilter = (filter: string) => {
    setGlobalFilterState(filter || null);
    setPagination((prev) => ({ ...prev, pageIndex: 0 }));
  };

  const getDatatableParams = (): URLSearchParams => {
    const datatableParams = new URLSearchParams();
    if (globalFilter !== "") {
      datatableParams.set("referencia", globalFilter);
    }
    if (pagination.pageIndex > 0) {
      datatableParams.set("page", String(pagination.pageIndex));
    }
    if (pagination.pageSize !== 10) {
      datatableParams.set("size", String(pagination.pageSize));
    }
    if (sorting.length > 0) {
      sorting.forEach((s) => {
        datatableParams.append("sort", `${s.id},${s.desc ? "desc" : "asc"}`);
      });
    }
    return datatableParams;
  };

  return {
    sorting,
    setSorting,
    pagination: pagination,
    setPagination,
    globalFilter,
    setGlobalFilter,
    onPageChange,
    onRowsPerPageChange,
    datatableParams: getDatatableParams(),
    resetPageIndex,
  };
};
