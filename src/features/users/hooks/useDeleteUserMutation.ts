import { useMutation, useQueryClient } from "@tanstack/react-query";
import { UserService } from "../services/UserService";
import { useSearchParams } from "react-router-dom";
import { useNotification } from "../../../lib/notistack";
import { ApiError } from "../../../shared/errors/ApiError";

export const useDeleteUserMutation = (onSuccess: () => void) => {
  const queryClient = useQueryClient();
  const [searchParams] = useSearchParams();
  const { showSuccess, showError } = useNotification();
  const mutation = useMutation({
    mutationFn: (userId: number) => UserService.deleteUser(userId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["users", searchParams.toString()],
      });
      showSuccess("Usuario eliminado exitosamente");
      onSuccess();
    },
    onError: (error: unknown) => {
      if (error instanceof ApiError) {
        if (error.statusCode === 404) {
          showError("El usuario que intentas eliminar no existe o ya ha sido eliminado.");
          return;
        }
      }
      showError("Ocurrió un error inesperado al intentar eliminar el usuario.");
      console.error("Error:", error);
    },
  });

  return {
    deleteUser: mutation.mutateAsync,
    isDeleting: mutation.isPending,
  };
};
