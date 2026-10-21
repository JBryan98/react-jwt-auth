import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import { Breadcrumbs as MuiBreadcrumbs, Typography, Skeleton } from "@mui/material";
import { useMatches, useNavigation } from "react-router-dom";
import AppLink from "./AppLink";

interface RouteHandle {
  breadcrumb?: string | ((data: any) => string | undefined);
  roles?: string[];
}

interface MatchWithHandle {
  id: string;
  pathname: string;
  data: any; // Data devuelta por el loader
  handle?: RouteHandle;
}

const Breadcrumb = () => {
  const matches = useMatches() as MatchWithHandle[];
  const navigation = useNavigation();

  // Comprobamos si la aplicación está realizando una navegación/carga de loader
  const isLoading = navigation.state === "loading";

  // 1. Filtramos solo las rutas que definieron metadata en `handle.breadcrumb`
  const breadcrumbMatches = matches.filter((match) =>
    Boolean(match.handle?.breadcrumb)
  );

  return (
    <MuiBreadcrumbs
      separator={<NavigateNextIcon fontSize="small" />}
      aria-label="breadcrumb"
      sx={{ mb: 2 }}
    >
      {breadcrumbMatches.map((match, index) => {
        const isLast = index === breadcrumbMatches.length - 1;
        const { breadcrumb } = match.handle!;

        // 2. Evaluamos si el breadcrumb es una función dinámica o una cadena fija
        const label =
          typeof breadcrumb === "function"
            ? breadcrumb(match.data)
            : breadcrumb;

        // 3. Si es una función dinámica (depende de loader) Y no hay data aún o la página está en estado "loading"
        const isDynamic = typeof breadcrumb === "function";
        const showSkeleton = isDynamic && (!match.data || isLoading);

        if (showSkeleton) {
          return (
            <Skeleton
              key={match.id}
              variant="text"
              width={100}
              height={24}
              animation="wave"
            />
          );
        }

        // Si la función retorna null o no hay label, omitimos este elemento
        if (!label) return null;

        return isLast ? (
          <Typography
            key={match.id}
            variant="body2"
            color="text.primary"
            sx={{ fontWeight: "bold" }}
          >
            {label}
          </Typography>
        ) : (
          <AppLink
            key={match.id}
            underline="hover"
            href={match.pathname}
            variant="body2"
          >
            {label}
          </AppLink>
        );
      })}
    </MuiBreadcrumbs>
  );
};

export default Breadcrumb;