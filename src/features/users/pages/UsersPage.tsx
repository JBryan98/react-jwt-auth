import AddIcon from "@mui/icons-material/Add";
import FilterListIcon from "@mui/icons-material/FilterList";
import { Button } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { Fragment, useState } from "react";
import DeleteFormDialog from "../../../shared/components/form/DeleteFormDialog";
import AppTable from "../../../shared/components/table/AppTable";
import { useDataTable } from "../../../shared/hooks/useDataTable";
import { roleQueries } from "../../roles/queries/roleQueriesFactory";
import ChangePasswordFormDialog from "../components/ChangePasswordFormDialog";
import CreateUpdateUserFormDialog from "../components/CreateUpdateUserFormDialog";
import { UserTableColumns } from "../components/UserTableColumns";
import UserFilterFormDrawer from "../components/UserFilterFormDrawer";
import { useDeleteUserMutation } from "../hooks/useDeleteUserMutation";
import { useUserFilterParams } from "../hooks/useUserFilterParams";
import { userQueries } from "../queries/userQueriesFactory";

export type ModalAction =
  | "CREATE"
  | "UPDATE"
  | "CHANGE_PASSWORD"
  | "DELETE"
  | "FILTER";

type UserModalState = {
  action: ModalAction | null;
  userId: number | null;
};

const UsersPage = () => {
  // Estado para manejar los modales que se abren desde la tabla
  const [modalState, setModalState] = useState<UserModalState>({
    action: null,
    userId: null,
  });

  const handleTableActions = (action: ModalAction, id: number | null) => {
    switch (action) {
      case "CREATE":
        setModalState({ action: "CREATE", userId: null });
        break;
      case "UPDATE":
        setModalState({ action: "UPDATE", userId: id });
        break;
      case "CHANGE_PASSWORD":
        setModalState({ action: "CHANGE_PASSWORD", userId: id });
        break;
      case "DELETE":
        setModalState({ action: "DELETE", userId: id });
        break;
      case "FILTER":
        setModalState({ action: "FILTER", userId: null });
        break;
      default:
        throw new Error(`Se recibió una acción no valida: ${action}`);
    }
  };

  const onClose = () => {
    setModalState({ action: null, userId: null });
  };

  // Fetch de usuarios
  // URLSearchParams para filtrar usuarios
  const { filtersAsQueryParams } = useUserFilterParams();
  const { datatableParams } = useDataTable();

  const searchParams = new URLSearchParams([
    ...datatableParams,
    ...filtersAsQueryParams,
  ]);

  const usersData = useQuery(userQueries.list(searchParams));

  const rolesData = useQuery(
    roleQueries.list(new URLSearchParams({ size: "100" })),
  );

  // Mutación para eliminar usuario
  const { deleteUser, isDeleting } = useDeleteUserMutation(onClose);
  const onDelete = async () => {
    await deleteUser(modalState.userId!);
  };

  return (
    <Fragment>
      <AppTable
        columns={UserTableColumns(handleTableActions)}
        data={usersData.data?.content || []}
        isLoading={usersData.isLoading}
        isRefetching={usersData.isRefetching}
        rowIdKey="id"
        rowCount={usersData.data?.page.totalElements || 0}
        pageCount={usersData.data?.page.totalPages || 0}
        globalFilterPlaceholder="Buscar usuarios..."
        toolbarActions={
          <>
            <Button
              onClick={() => handleTableActions("CREATE", null)}
              variant="contained"
              startIcon={<AddIcon />}
            >
              Crear Usuario
            </Button>
            <Button
              onClick={() => handleTableActions("FILTER", null)}
              variant="contained"
              color="secondary"
              startIcon={<FilterListIcon />}
            >
              Filtrar
            </Button>
          </>
        }
      />

      <CreateUpdateUserFormDialog
        key={modalState.userId} // Forzar re-renderizado cuando cambia el usuario seleccionado
        open={modalState.action === "UPDATE" || modalState.action === "CREATE"}
        onClose={onClose}
        userId={modalState.userId}
      />
      <ChangePasswordFormDialog
        open={modalState.action === "CHANGE_PASSWORD"}
        onClose={onClose}
        userId={modalState.userId!}
        isAdmin={true}
      />
      <DeleteFormDialog
        title="Eliminar Usuario"
        open={modalState.action === "DELETE"}
        onClose={onClose}
        isDeleting={isDeleting}
        onDelete={onDelete}
      />
      <UserFilterFormDrawer
        open={modalState.action === "FILTER"}
        onClose={onClose}
        roles={rolesData.data?.content || []}
      />
    </Fragment>
  );
};

export default UsersPage;
