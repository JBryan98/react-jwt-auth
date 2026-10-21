import { useMutation } from "@tanstack/react-query";
import { UserService } from "../services/UserService";
import type { AdminChangePasswordForm } from "../schemas/updateUserPasswordSchema";
import { useNotification } from "../../../lib/notistack";

export const useChangePasswordMutation = (onSuccess: () => void) => {
  const { showError, showSuccess } = useNotification();
  const mutation = useMutation({
    mutationFn: ({
      userId,
      data,
    }: {
      userId: number;
      data: AdminChangePasswordForm;
    }) => UserService.changePassword(userId, data),
    onSuccess: () => {
      showSuccess("Se actualizó la contraseña del usuario correctamente.");
      onSuccess();
    },
    onError: (error: unknown) => {
      showError("Error al actualizar la contraseña del usuario.");
      console.error("Error", error);
    },
  });

  return {
    changePassword: mutation.mutateAsync,
    isSubmitting: mutation.isPending,
  };
};
