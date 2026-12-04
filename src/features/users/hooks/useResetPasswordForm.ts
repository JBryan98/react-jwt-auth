import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  resetPasswordSchema,
  type ResetPasswordForm
} from "../schemas/updateUserPasswordSchema";
import { useResetPasswordMutation } from "./useResetPasswordMutation";

interface UseAdminChangePasswordFormProps {
  userId: number;
  open: boolean;
  onClose: () => void;
}

export const useResetPasswordForm = ({
  userId,
  open,
  onClose,
}: UseAdminChangePasswordFormProps) => {
  const defaultValues = {
    newPassword: "",
  };
  const form = useForm<ResetPasswordForm>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues,
  });

  const { isSubmitting, resetPassword } =
    useResetPasswordMutation(onClose);

  useEffect(() => {
    if (!open) {
      form.reset(defaultValues);
    }
  }, [open]);

  const onSubmit = form.handleSubmit(async (data) => {
    await resetPassword({ userId, data });
  });

  return {
    form,
    isSubmitting,
    onSubmit,
  };
};
