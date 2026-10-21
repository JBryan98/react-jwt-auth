import { Paper, Stack, Typography } from "@mui/material";
import Breadcrumb from "../shared/components/Breadcrumb";
import { Outlet, useMatches } from "react-router-dom";

// 1. Interfaz para tipar el handle
interface RouteHandle {
  title?: string | ((data: any, params: any) => string | undefined);
  breadcrumb?: string | ((data: any, params: any) => string | undefined);
}

interface CustomMatch {
  id: string;
  pathname: string;
  data: any;
  params: Record<string, string | undefined>;
  handle?: RouteHandle;
}

const PageHeaderLayout = () => {
  const matches = useMatches() as CustomMatch[];

  // 2. Obtenemos los datos del último nivel (leaf route) por si el título los necesita
  const leafMatch = matches[matches.length - 1];

  // 3. Buscamos el último match que haya definido un `title`
  const currentRouteWithTitle = matches
    .slice()
    .reverse()
    .find((match) => Boolean(match.handle?.title));

  const handleTitle = currentRouteWithTitle?.handle?.title;

  // 4. Resolvemos si es función dinámica o cadena estática
  const resolvedTitle =
    typeof handleTitle === "function"
      ? handleTitle(leafMatch?.data, leafMatch?.params)
      : handleTitle;

  // 5. Fallback por si la ruta no definió título
  const title = resolvedTitle || "Panel Principal";

  return (
    <>
      <Paper elevation={0}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            mb: 3,
            justifyContent: { xs: "flex-start", sm: "space-between" },
            alignItems: { xs: "flex-start", sm: "center" },
            gap: 2,
            p: 2,
          }}
        >
          <Typography variant="h2">{title}</Typography>
          <Breadcrumb />
        </Stack>
      </Paper>
      <Outlet/>
    </>
  );
};

export default PageHeaderLayout;
