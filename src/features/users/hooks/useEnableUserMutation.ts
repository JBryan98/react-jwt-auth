import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNotification } from "../../../lib/notistack";
import { ApiError } from "../../../shared/errors/ApiError";
import { userQueries } from "../queries/userQueriesFactory";
import { UserService } from "../services/UserService";

export const useEnableUserMutation = (onSuccess: () => void) => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotification();
  const mutation = useMutation({
    mutationFn: (userId: number) => UserService.enable(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: userQueries.lists(),
      });
      showSuccess("Usuario habilitado exitosamente");
      onSuccess();
    },
    onError: (error: unknown) => {
      if (error instanceof ApiError) {
        if (error.status === 404) {
          showError(
            "El usuario que intentas habilitar no existe o ya ha sido eliminado.",
          );
          return;
        }
      }
      showError(
        "Ocurrió un error inesperado al intentar habilitar el usuario.",
      );
      console.error("Error:", error);
    },
  });

  return {
    enableUser: mutation.mutateAsync,
    isEnabling: mutation.isPending,
  };
};
