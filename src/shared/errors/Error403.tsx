import { Alert, AlertTitle, Button, Stack, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Error403 = () => {
  const navigate = useNavigate();
  return (
    <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
      <img src="/403.svg" style={{ maxWidth: "500px" }} />
      <Alert severity="error">
        <AlertTitle>Error 403: Acceso denegado</AlertTitle>
        <Typography variant="body1" gutterBottom>
          No cuentas con los permisos necesarios para acceder a esta sección.
          Por favor, contacta al administrador del sistema si crees que esto es
          un error.
        </Typography>
        <Button
          variant="contained"
          color="error"
          onClick={() => navigate("/home", { replace: true })}
        >
          Ir a la página de inicio
        </Button>
      </Alert>
    </Stack>
  );
};

export default Error403;
