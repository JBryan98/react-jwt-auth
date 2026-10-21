import { Grid } from "@mui/material";
import FilterDrawerForm from "../../../shared/components/form/FilterDrawerForm";
import RHFBooleanSelect from "../../../shared/components/form/rhf/RHFBooleanSelect";
import RHFMultipleCheckboxSelect from "../../../shared/components/form/rhf/RHFMultipleCheckboxSelect";
import type { Role } from "../../roles/type/Role";
import { useUserFilter } from "../hooks/useUserFilter";

interface Props {
  roles: Role[];
  open: boolean;
  onClose: () => void;
}

const UserFilterFormDrawer = ({ roles, open, onClose }: Props) => {
  const { form, onSubmit, cleanFilters } = useUserFilter({
    open,
    onClose,
  });

  return (
    <FilterDrawerForm
      open={open}
      onClose={onClose}
      title="Filtrar Usuarios"
      onSubmit={onSubmit}
      onCleanFilters={cleanFilters}
      formId="user-filter-form"
      formFields={
        <Grid container spacing={2}>
          <Grid size={12}>
            <RHFMultipleCheckboxSelect
              control={form.control}
              name="roleIds"
              label="Roles"
              data={roles}
              keyId={"id"}
              keyLabel={"name"}
            />
          </Grid>
          <Grid size={12}>
            <RHFBooleanSelect
              control={form.control}
              name="active"
              label="Activos"
              allowClear
              clearLabel="Todos"
            />
          </Grid>
        </Grid>
      }
    />
  );
};

export default UserFilterFormDrawer;
