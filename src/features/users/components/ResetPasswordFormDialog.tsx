import { Grid } from "@mui/material";
import { FormDialog } from "../../../shared/components/form";
import PasswordTextfield from "../../auth/components/PasswordTextfield";
import { useResetPasswordForm } from "../hooks/useResetPasswordForm";

interface Props {
  open: boolean;
  onClose: () => void;
  userId: number;
}

const ResetPasswordFormDialog = ({ open, onClose, userId }: Props) => {
  const { onSubmit, form, isSubmitting } = useResetPasswordForm({
    onClose,
    userId,
    open,
  });
  const { control } = form;
  return (
    <FormDialog
      formId={"reset-password"}
      open={open}
      onClose={onClose}
      title={"Restablecer contraseña"}
      onSubmit={onSubmit}
      fullWidth={true}
      isSubmitting={isSubmitting}
      maxWidth="sm"
      formFields={
        <Grid container spacing={2}>
          <Grid size={12}>
            <PasswordTextfield
              control={control}
              name="newPassword"
              label="Nueva contraseña"
            />
          </Grid>
        </Grid>
      }
    />
  );
};

export default ResetPasswordFormDialog;
