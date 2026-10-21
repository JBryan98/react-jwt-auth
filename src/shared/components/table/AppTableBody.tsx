import {
  LinearProgress,
  Skeleton,
  TableBody,
  TableCell,
  TableRow
} from "@mui/material";
import type {
  ReactTable,
  RowData,
  TableFeatures,
  TableState,
} from "@tanstack/react-table";
import { useSearchParams } from "react-router-dom";

interface Props<
  TFeatures extends TableFeatures,
  TData extends RowData,
  TSelected = TableState<TFeatures>,
> {
  data: TData[];
  isLoading: boolean;
  isRefetching: boolean;
  table: ReactTable<TFeatures, TData, TSelected>;
}

const AppTableBody = <TFeatures extends TableFeatures, TData extends RowData>({
  data,
  isLoading,
  isRefetching,
  table,
}: Props<TFeatures, TData>) => {
  const [searchParams] = useSearchParams();
  const size = searchParams.get("size") || "10";
  const totalColumns = table.getAllLeafColumns().length;

  // 1. Estado de carga inicial (Skeleton)
  if (isLoading) {
    return (
      <TableBody>
        {Array.from({ length: Number(size) }).map((_, rowIndex) => (
          <TableRow key={rowIndex}>
            {table.getAllLeafColumns().map((column, columnIndex) => (
              <TableCell key={column.id} align="center">
                <Skeleton
                  variant="text"
                  width={`${55 + ((rowIndex + columnIndex) % 4) * 12}%`}
                />
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    );
  }

  // 2. Sin resultados (cuando ya no está cargando ni refetching)
  if (data.length === 0) {
    return (
      <TableBody>
        <TableRow>
          <TableCell colSpan={totalColumns} align="center">
            No se encontraron resultados.
          </TableCell>
        </TableRow>
      </TableBody>
    );
  }

  // 3. Renderizado normal de la tabla (incluyendo soporte visual para isRefetching)
  return (
    <TableBody>
      {/* Si está refetching, mostramos una barra de carga sutil sobre la tabla */}
      {isRefetching && (
        <TableRow>
          <TableCell style={{ padding: 0, borderBottom: 0, position: "relative" }} colSpan={totalColumns}>
            <LinearProgress sx={{ position: "absolute", width: "100%", left: 0 }} />
          </TableCell>
        </TableRow>
      )}

      {table.getRowModel().rows.map((row) => (
        <TableRow key={row.id} hover>
          {row.getAllCells().map((cell) => (
            <TableCell key={cell.id}>
              <table.FlexRender cell={cell} />
            </TableCell>
          ))}
        </TableRow>
      ))}
    </TableBody>
  );
};

export default AppTableBody;