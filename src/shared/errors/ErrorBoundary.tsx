import { Alert, AlertTitle } from "@mui/material";
import { isRouteErrorResponse, useRouteError } from "react-router-dom";
import { ApiError } from "./ApiError";
import Error401 from "./Error401";
import Error403 from "./Error403";

const ErrorBoundary = () => {
  let error = useRouteError();
  // Errores del lado del cliente (React Router)
  if (isRouteErrorResponse(error)) {
    if (error.status === 401) {
      return <Error401 />;
    } else if (error.status === 403) {
      return <Error403 />;
    }
    return (
      <Alert severity="error">
        <AlertTitle>
          Error {error.status} - {error.statusText}
        </AlertTitle>
        {error.data}
      </Alert>
    );
  }
  // Errores del lado del servidor (API)
  else if (error instanceof ApiError) {
    if (error.statusCode === 401) {
      return <Error401 />;
    } else if (error.statusCode === 403) {
      return <Error403 />;
    } else {
      return (
        <Alert severity="error">
          <AlertTitle>Error {error.statusCode}</AlertTitle>
          {error.message}
        </Alert>
      );
    }
  }
  // Errores del lado del cliente (JavaScript - errores de código)
  else if (error instanceof Error) {
    return <Alert severity="error">Error: {error.message}</Alert>;
  }
  // Errores desconocidos
  else {
    return (
      <Alert severity="error">
        Hubo un error inesperado, si el problema persiste, por favor contacte al
        administrador del sistema.
      </Alert>
    );
  }
};

export default ErrorBoundary;
