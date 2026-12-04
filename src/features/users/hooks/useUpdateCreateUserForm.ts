import { zodResolver } from "@hookform/resolvers/zod";
import { useQueries } from "@tanstack/react-query";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNotification } from "../../../lib/notistack";
import { ApiError } from "../../../shared/errors/ApiError";
import { RoleService } from "../../roles/service/RoleService";
import {
  createUserSchema,
  updateUserSchema,
  type CreateUserForm,
  type UpdateUserForm,
} from "../schemas/createUpdateUserSchema";
import { UserService } from "../services/UserService";
import { useCreateUpdateUserMutation } from "./useCreateUpdateUserMutation";

interface UseUpdateUserFormProps {
  userId: number | undefined;
  open: boolean;
  onClose: () => void;
}

const defaultValues = {
  firstName: "",
  lastName: "",
  email: "",
  roleIds: [],
  username: "",
  password: "",
};

export const useCreateUpdateUserForm = ({
  userId,
  open,
  onClose,
}: UseUpdateUserFormProps) => {
  const { showError } = useNotification();

  const isUpdate = userId !== undefined;
  const schema = isUpdate ? updateUserSchema : createUserSchema;

  const form = useForm<UpdateUserForm | CreateUserForm>({
    resolver: zodResolver(schema),
    defaultValues,
  });

  const { isSubmitting, mutateUser } = useCreateUpdateUserMutation(form, onClose);
  const { reset } = form;

  const results = useQueries({
    queries: [
      {
        queryKey: ["user", userId],
        queryFn: () => UserService.getUserById(userId!),
        enabled: open && isUpdate,
      },
      {
        queryKey: ["roles", new URLSearchParams({ size: "100" }).toString()],
        queryFn: () => RoleService.getRoles(new URLSearchParams({ size: "100" })),
        enabled: open,
      },
    ],
  });

  // El orden debe coincidir con el orden de las queries en useQueries
  const [userResult, rolesResult] = results;
  const roles = rolesResult.data?.content || [];
  const user = userResult.data;
  const isLoading = results.some((query) => query.isLoading);
  const isError = results.some((query) => query.isError);

  // Manejar datos del formulario cuando se abre el modal o cambia el usuario seleccionado
  useEffect(() => {
    if (!open) {
      reset(defaultValues);
      return;
    }
    if (user) {
      reset({
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        roleIds: user.roles?.map((role) => role.id),
      });
    }
  }, [open, user, reset]);

  useEffect(() => {
    if (!open) return;

    results.forEach((query, index) => {
      if (query.isError) {
        const queryName = index === 0 ? "los datos del usuario" : "los roles";

        if (query.error instanceof ApiError) {
          showError(query.error.message);
        }

        console.error(`Hubo un error al cargar ${queryName}:`, query.error);
      }
    });
  }, [open, results, showError]);

  const onSubmit = form.handleSubmit(async (data) => {
    await mutateUser({
      userId: userId,
      data: data as UpdateUserForm | CreateUserForm,
    });
  });

  return {
    form,
    roles,
    isLoading,
    isSubmitting,
    isError,
    userError: userResult.error,
    rolesError: rolesResult.error,
    onSubmit,
  };
};
