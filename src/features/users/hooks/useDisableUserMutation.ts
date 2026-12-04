import { useMutation, useQueryClient } from "@tanstack/react-query";
import { HttpStatusCode } from "axios";
import { useNotification } from "../../../lib/notistack";
import { ApiError } from "../../../shared/errors/ApiError";
import { userQueries } from "../queries/userQueriesFactory";
import { UserService } from "../services/UserService";

export const useDisableUserMutation = (onSuccess: () => void) => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotification();

  const mutation = useMutation({
    mutationFn: (userId: number) => UserService.disable(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: userQueries.lists()
      });
      showSuccess("Usuario deshabilitado exitosamente");
      onSuccess();
    },
    onError: (error: unknown) => {
      if (error instanceof ApiError) {
        if (error.status === HttpStatusCode.NotFound) {
          showError(
            "El usuario que intentas deshabilitar no existe o ya ha sido deshabilitado.",
          );
          return;
        }
      }
      showError(
        "Ocurrió un error inesperado al intentar deshabilitar el usuario.",
      );
      console.error("Error:", error);
    },
  });

  return {
    disableUser: mutation.mutateAsync,
    isDisabling: mutation.isPending,
  };
};
