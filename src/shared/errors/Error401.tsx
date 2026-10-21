import { Alert, AlertTitle, Button, Stack, Typography } from "@mui/material";
import { useAuthStore } from "../../features/auth/store/useAuthStore";
import { useNavigate } from "react-router-dom";

const Error401 = () => {
  const navigate = useNavigate();
  const logout = useAuthStore((state) => state.logout);
  return (
    <Stack sx={{ justifyContent: "center", alignItems: "center" }}>
      <img src="/401.svg" style={{ maxWidth: "500px" }} />
      <Alert severity="error">
        <AlertTitle>Error 401: Sin autorización</AlertTitle>
        <Typography variant="body2" gutterBottom>
          Hubo un problema con tu sesión. Por favor, inicia sesión nuevamente.
        </Typography>
        <Button
          variant="contained"
          size="small"
          color="error"
          onClick={() => {
            logout();
            navigate("/login", { replace: true });
          }}
        >
          Iniciar Sesión
        </Button>
      </Alert>
    </Stack>
  );
};

export default Error401;
