import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  adminChangePasswordSchema,
  userChangePasswordSchema,
  type AdminChangePasswordForm,
  type UserChangePasswordForm,
} from "../schemas/updateUserPasswordSchema";
import { useChangePasswordMutation } from "./useChangePasswordMutation";
import { useEffect } from "react";

interface UseAdminChangePasswordFormProps {
  userId: number;
  open: boolean;
  onClose: () => void;
  isAdmin: boolean;
}

const adminDefaultValues = {
  newPassword: "",
};

const userDefaultValues = {
  ...adminDefaultValues,
  currentPassword: "",
  confirmNewPassword: "",
};

export const useChangePasswordForm = ({
  userId,
  open,
  onClose,
  isAdmin = false,
}: UseAdminChangePasswordFormProps) => {
  const schema = isAdmin ? adminChangePasswordSchema : userChangePasswordSchema;
  const form = useForm<AdminChangePasswordForm | UserChangePasswordForm>({
    resolver: zodResolver(schema),
    defaultValues: isAdmin ? adminDefaultValues : userDefaultValues,
  });

  const { isSubmitting, changePassword } = useChangePasswordMutation(onClose);

  useEffect(() => {
    if (!open) {
        form.reset(isAdmin ? adminDefaultValues : userDefaultValues);
    }
  }, [open])


  const onSubmit = form.handleSubmit(async (formData) => {
    const data = {
        newPassword: formData.newPassword,
    }
    await changePassword({ userId, data });
  });

  return {
    form,
    isSubmitting,
    onSubmit,
  };
};
