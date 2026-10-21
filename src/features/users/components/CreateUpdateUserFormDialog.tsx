import { Grid } from "@mui/material";
import FormDialog from "../../../shared/components/form/FormDialog";
import RHFTextfield from "../../../shared/components/form/rhf/RHFTextfield";
import RHFMultipleCheckboxSelect from "../../../shared/components/form/rhf/RHFMultipleCheckboxSelect";
import PasswordTextfield from "../../auth/components/PasswordTextfield";
import { useCreateUpdateUserForm } from "../hooks/useUpdateCreateUserForm";

interface Props {
  open: boolean;
  onClose: () => void;
  userId: number | null;
}

const CreateUpdateUserFormDialog = ({
  open,
  onClose,
  userId,
}: Props) => {
  const { form, isLoading, isSubmitting, isError, onSubmit, roles } = useCreateUpdateUserForm({
    userId,
    open,
    onClose
  });
  const isUpdate = userId !== null;
  const control = form.control;

  return (
    <Grid container spacing={2}>
      <FormDialog
        formId="update-user"
        open={open}
        onClose={onClose}
        title={isUpdate ? "Editar usuario" : "Crear usuario"}
        description={
          isUpdate
            ? "Actualiza los datos del usuario a excepción del usuario y la contraseña. Para cambiar la contraseña, utilice la opción de restablecer contraseña."
            : undefined
        }
        onSubmit={onSubmit}
        isLoading={isLoading}
        isSubmitting={isSubmitting}
        isError={isError}
        errorMessage="Hubo un error al cargar los datos del formulario"
        formFields={
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 6 }}>
              <RHFTextfield
                control={control}
                name="firstName"
                label="Nombres"
              />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <RHFTextfield
                control={control}
                name="lastName"
                label="Apellidos"
              />
            </Grid>
            <Grid size={12}>
              <RHFTextfield
                control={control}
                name="email"
                label="Correo electrónico"
              />
            </Grid>
            {!isUpdate && (
              <>
                <Grid size={12}>
                  <RHFTextfield
                    control={control}
                    label="Usuario"
                    name="username"
                  />
                </Grid>
                <Grid size={12}>
                  <PasswordTextfield
                    control={control}
                    label="Contraseña"
                    name="password"
                  />
                </Grid>
              </>
            )}
            <Grid size={12}>
              <RHFMultipleCheckboxSelect
                control={control}
                name="roleIds"
                data={roles}
                label="Roles"
                keyId="id"
                keyLabel="name"
              />
            </Grid>
          </Grid>
        }
      />
    </Grid>
  );
};

export default CreateUpdateUserFormDialog;
