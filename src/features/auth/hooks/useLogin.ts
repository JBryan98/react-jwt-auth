import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useNotification } from "../../../lib/notistack";
import type { LoginFormSchema } from "../schemas/loginFormSchema";
import { authService } from "../services/AuthService";
import { useAuthStore } from "../store/useAuthStore";

export const useLogin = () => {
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const { showError } = useNotification();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const login = async (data: LoginFormSchema) => {
    setIsSubmitting(true);
    try {
      const { token, profile } = await authService.login(
        data.username.trim(),
        data.password,
      );
      const { setToken, setProfile } = useAuthStore.getState();
      setToken(token.accessToken);
      setProfile(profile);
      const returnUrl = searchParams.get("returnUrl") || "/home";
      navigate(returnUrl, { replace: true });
    } catch (error: any) {
      showError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { isSubmitting, login };
};
