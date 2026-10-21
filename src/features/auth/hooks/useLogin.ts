import { useState } from "react";
import type { LoginFormSchema } from "../schemas/loginFormSchema";
import { authService } from "../services/AuthService";
import { useAuthStore } from "../store/useAuthStore";
import { useNavigate } from "react-router-dom";
import { handleApiError } from "../../../shared/errors/handleApiError";
import { useNotification } from "../../../lib/notistack";

export const useLogin = () => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const { showError } = useNotification();
  const navigate = useNavigate();
  const login = async (data: LoginFormSchema) => {
    setIsSubmitting(true);
    try {
      const { token, profile } = await authService.login(
        data.username.trim(),
        data.password,
      );
      const { setToken, setProfile } = useAuthStore.getState();
      setToken(token);
      setProfile(profile);
      navigate("/home", { replace: true });
    } catch (error) {
      handleApiError(error, showError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { isSubmitting, login };
};
