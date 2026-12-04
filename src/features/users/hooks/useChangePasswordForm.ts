import { useForm } from "react-hook-form";
import { useChangePasswordMutation } from "./useChangePasswordMutation";
import {
  changePasswordSchema,
  type ChangePasswordForm,
} from "../schemas/updateUserPasswordSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";

interface ChangePasswordFormProps {
  userId: number;
  open: boolean;
  onClose: () => void;
}

export const useChangePasswordForm = ({
  userId,
  open,
  onClose,
}: ChangePasswordFormProps) => {
  const defaultValues = {
    newPassword: "",
    currentPassword: "",
    confirmNewPassword: "",
  };

  const form = useForm<ChangePasswordForm>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues,
  });

  const { isSubmitting, changePassword } = useChangePasswordMutation(
    form,
    onClose,
  );

  useEffect(() => {
    if (!open) {
      form.reset(defaultValues);
    }
  }, [open]);

  const onSubmit = form.handleSubmit(async (data) => {
    await changePassword({ userId, data });
  });

  return {
    form,
    isSubmitting,
    onSubmit,
  };
};
