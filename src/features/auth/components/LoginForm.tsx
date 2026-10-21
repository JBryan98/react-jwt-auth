import Typography from "@mui/material/Typography";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  loginFormSchema,
  type LoginFormSchema,
} from "../schemas/loginFormSchema";
import PasswordTextfield from "./PasswordTextfield";
import RHFTextfield from "../../../shared/components/form/rhf/RHFTextfield";
import InputAdornment from "@mui/material/InputAdornment";
import PersonIcon from "@mui/icons-material/Person";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { useLogin } from "../hooks/useLogin";

const LoginForm = () => {
  const { isSubmitting, login } = useLogin();
  const { control, handleSubmit } = useForm<LoginFormSchema>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormSchema) => {
    await login(data);
  };

  return (
    <Stack
      component="form"
      onSubmit={handleSubmit(onSubmit)}
      className="login-form"
      autoComplete="off"
      noValidate
      spacing={2}
      sx={{ width: "100%" }}
    >
      <Typography variant="h1" align="center">
        Iniciar sesión
      </Typography>

      <RHFTextfield
        control={control}
        label="Usuario"
        name="username"
        textFieldProps={{
          slotProps: {
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <PersonIcon />
                </InputAdornment>
              ),
            },
          },
        }}
      />
      <PasswordTextfield control={control} label="Contraseña" name="password" />
      <Button
        type="submit"
        fullWidth
        disabled={isSubmitting}
        variant="contained"
        sx={{
          backgroundColor: "black",
          borderRadius: 0,
          color: "white",
          p: 2,
        }}
      >
        {isSubmitting ? "Iniciando sesión..." : "Iniciar sesión"}
      </Button>
    </Stack>
  );
};

export default LoginForm;
