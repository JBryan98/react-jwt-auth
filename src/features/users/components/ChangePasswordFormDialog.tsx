import { Grid } from "@mui/material";
import FormDialog from "../../../shared/components/form/FormDialog";
import PasswordTextfield from "../../auth/components/PasswordTextfield";
import { useChangePasswordForm } from "../hooks/useChangePasswordForm";

interface Props {
  isAdmin: boolean;
  open: boolean;
  onClose: () => void;
  userId: number;
}

const ChangePasswordFormDialog = ({
  isAdmin,
  open,
  onClose,
  userId,
}: Props) => {
  const { onSubmit, form, isSubmitting } = useChangePasswordForm({
    isAdmin,
    onClose,
    userId,
    open,
  });
  const { control } = form;
  return (
    <FormDialog
      formId={`${isAdmin ? "admin-change-password" : "user-change-password"}`}
      open={open}
      onClose={onClose}
      title={isAdmin ? "Restablecer contraseña" : "Cambiar contraseña"}
      onSubmit={onSubmit}
      fullWidth={true}
      isSubmitting={isSubmitting}
      maxWidth="sm"
      formFields={
        <Grid container spacing={2}>
          {!isAdmin && (
            <Grid size={12}>
              <PasswordTextfield
                control={control}
                name="currentPassword"
                label="Contraseña actual"
              />
            </Grid>
          )}
          <Grid size={12}>
            <PasswordTextfield
              control={control}
              name="newPassword"
              label="Nueva contraseña"
            />
          </Grid>
          {!isAdmin && (
            <Grid size={12}>
              <PasswordTextfield
                control={control}
                name="confirmNewPassword"
                label="Confirmar nueva contraseña"
              />
            </Grid>
          )}
        </Grid>
      }
    />
  );
};

export default ChangePasswordFormDialog;
