import { useChangePasswordForm } from "../hooks/useChangePasswordForm";
import { FormDialog } from "../../../shared/components/form";
import { Grid } from "@mui/material";
import { PasswordTextfield } from "../../auth";

interface Props {
  open: boolean;
  onClose: () => void;
  userId: number;
}

const ChangePasswordFormDialog = ({ open, onClose, userId }: Props) => {
  const { onSubmit, form, isSubmitting } = useChangePasswordForm({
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
              name="currentPassword"
              label="Contraseña actual"
            />
          </Grid>
          <Grid size={12}>
            <PasswordTextfield
              control={control}
              name="newPassword"
              label="Nueva contraseña"
            />
          </Grid>
          <Grid size={12}>
            <PasswordTextfield
              control={control}
              name="confirmNewPassword"
              label="Confirmar nueva contraseña"
            />
          </Grid>
        </Grid>
      }
    />
  );
};

export default ChangePasswordFormDialog;
