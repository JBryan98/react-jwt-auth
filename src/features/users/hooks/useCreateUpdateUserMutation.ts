import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UseFormReturn } from "react-hook-form";
import { useNotification } from "../../../lib/notistack";
import { ApiError } from "../../../shared/errors/ApiError";
import { userQueries } from "../queries/userQueriesFactory";
import type {
  CreateUserForm,
  UpdateUserForm,
} from "../schemas/createUpdateUserSchema";
import { UserService } from "../services/UserService";

export const useCreateUpdateUserMutation = (
  form: UseFormReturn<CreateUserForm | UpdateUserForm>,
  onSuccessCallback: () => void,
) => {
  const queryClient = useQueryClient();
  const { showSuccess, showError } = useNotification();

  const mutation = useMutation({
    mutationFn: async ({
      userId,
      data,
    }: {
      userId: number | null;
      data: CreateUserForm | UpdateUserForm;
    }) => {
      if (userId !== null) {
        return UserService.updateUser(userId, data as UpdateUserForm);
      } else {
        return UserService.createUser(data as CreateUserForm);
      }
    },
    onSuccess: (_, variables) => {
      // Se invalida la query usando los searchParams actuales de la URL en ambos casos
      queryClient.invalidateQueries({
        queryKey: userQueries.lists(),
      });

      const actionText = variables.userId !== null ? "actualizado" : "creado";
      showSuccess(`Usuario ${actionText} exitosamente`);
      onSuccessCallback();
    },
    onError: (error: unknown, variables) => {
      const actionContext =
        variables.userId !== null
          ? "actualizar el usuario"
          : "crear el usuario";
      handleMutationError(error, actionContext, form);
    },
  });

  const handleMutationError = (
    error: unknown,
    actionContext: string,
    formInstance: UseFormReturn<any>,
  ) => {
    if (error instanceof ApiError) {
      if (error.code === "DUPLICATED_EMAIL") {
        formInstance.setError("email", {
          type: "custom",
          message: error.message,
        });
      }
      if (error.code === "DUPLICATED_USERNAME") {
        formInstance.setError("username", {
          type: "custom",
          message: error.message,
        });
      }

      showError(`Hubo un error al ${actionContext}: ${error.message}`);
      console.error(`ApiError al ${actionContext} [${error.code}]:`, error);
      return;
    }

    if (error instanceof Error) {
      console.error(`Error interno de cliente al ${actionContext}:`, error);
      showError(
        `Ocurrió un error inesperado al ${actionContext}. Si el problema persiste, contacta con el administrador.`,
      );
      return;
    }

    console.error(`Error desconocido al ${actionContext}:`, error);
    showError(
      `Error desconocido al ${actionContext}. Si el problema persiste, contacta con el administrador.`,
    );
  };

  return {
    mutateUser: mutation.mutateAsync,
    isSubmitting: mutation.isPending,
  };
};
