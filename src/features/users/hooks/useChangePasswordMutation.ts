import { useMutation } from "@tanstack/react-query";
import { useNotification } from "../../../lib/notistack";
import { UserService } from "../services/UserService";
import type { ChangePasswordForm } from "../schemas/updateUserPasswordSchema";
import { ApiError } from "../../../shared/errors/ApiError";
import type { UseFormReturn } from "react-hook-form";

export const useChangePasswordMutation = (
  form: UseFormReturn<ChangePasswordForm>,
  onSuccess: () => void,
) => {
  const { showError, showSuccess } = useNotification();

  const mutation = useMutation({
    mutationFn: ({
      userId,
      data,
    }: {
      userId: number;
      data: ChangePasswordForm;
    }) => UserService.changePassword(userId, data),
    onSuccess: () => {
      showSuccess("Se actualizó la contraseña correctamente.");
      onSuccess();
    },
    onError: (error: unknown) => {
      if (error instanceof ApiError) {
        if (error.code === "BAD_CREDENTIALS") {
          form.setError("currentPassword", {
            type: "custom",
            message: "La contraseña actual es incorrecta.",
          });
        }
      }
      showError("Ocurrió un error al cambiar la contraseña.");
      console.error("Error al cambiar la contraseña:", error);
    },
  });

  return {
    changePassword: mutation.mutateAsync,
    isSubmitting: mutation.isPending,
  };
};
