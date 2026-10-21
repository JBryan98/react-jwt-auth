import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import {
  Paper,
  Table,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TableSortLabel,
  Typography,
} from "@mui/material";
import { useTable, type ColumnDef, type RowData } from "@tanstack/react-table";
import { tblFeatures } from "../../../lib/tanstack/table/tableFeatures";
import { useDataTable } from "../../hooks/useDataTable";
import AppTableBody from "./AppTableBody";
import AppTablePaginationActions from "./AppTablePaginationActions";
import AppTableToolbar from "./AppTableToolbar";

interface Props<TData extends RowData> {
  columns: ColumnDef<typeof tblFeatures, TData>[];
  data: TData[];
  rowIdKey: keyof TData;
  rowCount: number;
  pageCount: number;
  isLoading: boolean;
  isRefetching: boolean;
  showGlobalFilter?: boolean;
  toolbarActions?: React.ReactNode;
  globalFilterPlaceholder?: string;
}

const AppTable = <TData extends RowData>({
  columns,
  data,
  pageCount,
  rowIdKey,
  rowCount,
  isLoading,
  isRefetching,
  toolbarActions,
  showGlobalFilter = true,
  globalFilterPlaceholder,
}: Props<TData>) => {
  const {
    sorting,
    setSorting,
    pagination,
    setPagination,
    globalFilter,
    setGlobalFilter,
    onPageChange,
    onRowsPerPageChange,
  } = useDataTable();
  const table = useTable(
    {
      key: "tanstack-table-manual-mode",
      columns: columns,
      data: data,
      pageCount: pageCount,
      rowCount: rowCount,
      features: tblFeatures,
      getRowId: (row) => String(row[rowIdKey]),
      state: {
        globalFilter,
        pagination,
        sorting,
      },
      onSortingChange: setSorting,
      onGlobalFilterChange: setGlobalFilter,
      onPaginationChange: setPagination,
      manualFiltering: true,
      manualPagination: true,
      manualSorting: true,
      //isMultiSortEvent: (_) => true, Habilita sorting por múltiples columnas
    },
    (state) => state,
  );

  const getAriaSort = (sortDirection: false | "asc" | "desc") => {
    if (sortDirection === "asc") return "ascending";
    if (sortDirection === "desc") return "descending";
    return "none";
  };

  const showToolbar = toolbarActions || showGlobalFilter;

  return (
    <Paper elevation={0}>
      {showToolbar && (
        <AppTableToolbar
          tableActions={toolbarActions}
          globalFilter={globalFilter}
          setGlobalFilter={setGlobalFilter}
          globalFilterPlaceholder={globalFilterPlaceholder}
        />
      )}
      <TableContainer>
        <Table size="small">
          <TableHead>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const sortDirection = header.column.getIsSorted();
                  return (
                    <TableCell
                      key={header.id}
                      colSpan={header.colSpan}
                      sortDirection={sortDirection || false}
                      aria-sort={getAriaSort(sortDirection || false)}
                      data-sort={sortDirection || undefined}
                    >
                      {header.isPlaceholder ? null : header.column.getCanSort() ? (
                        <TableSortLabel
                          active={!!sortDirection}
                          direction={sortDirection || undefined}
                          onClick={header.column.getToggleSortingHandler()}
                          IconComponent={ArrowDownwardIcon}
                        >
                          <table.FlexRender header={header} />
                        </TableSortLabel>
                      ) : (
                        <Typography variant="h5">
                          <table.FlexRender header={header} />
                        </Typography>
                      )}
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableHead>
          <AppTableBody
            data={data}
            isLoading={isLoading}
            isRefetching={isRefetching}
            table={table}
          />
        </Table>
        <TablePagination
          component="div"
          count={rowCount}
          page={pagination.pageIndex}
          rowsPerPage={pagination.pageSize}
          rowsPerPageOptions={[5, 10, 20, 30, 40, 50]}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
          ActionsComponent={AppTablePaginationActions}
        />
      </TableContainer>
    </Paper>
  );
};

export default AppTable;
