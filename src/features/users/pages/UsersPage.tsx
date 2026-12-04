import AddIcon from "@mui/icons-material/Add";
import FilterListIcon from "@mui/icons-material/FilterList";
import { Button } from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { Fragment, useState } from "react";
import { ConfirmFormDialog } from "../../../shared/components/form";
import { AppTable } from "../../../shared/components/table";
import { useDataTable } from "../../../shared/hooks/useDataTable";
import { roleQueries } from "../../roles/queries/roleQueriesFactory";
import CreateUpdateUserFormDialog from "../components/CreateUpdateUserFormDialog";
import ResetPasswordFormDialog from "../components/ResetPasswordFormDialog";
import UserFilterFormDrawer from "../components/UserFilterFormDrawer";
import { UserTableColumns } from "../components/UserTableColumns";
import { useDisableUserMutation } from "../hooks/useDisableUserMutation";
import { useEnableUserMutation } from "../hooks/useEnableUserMutation";
import { useUserFilterParams } from "../hooks/useUserFilterParams";
import { userQueries } from "../queries/userQueriesFactory";
import type { User } from "../types/User";

export type ModalAction =
  | "CREATE"
  | "UPDATE"
  | "CHANGE_PASSWORD"
  | "DISABLE"
  | "ENABLE"
  | "FILTER";

type UserModalState = {
  action: ModalAction | null;
  user: User | null;
};

const UsersPage = () => {
  // Estado para manejar los modales que se abren desde la tabla
  const [modalState, setModalState] = useState<UserModalState>({
    action: null,
    user: null,
  });

  const handleTableActions = (action: ModalAction, user: User | null) => {
    switch (action) {
      case "CREATE":
        setModalState({ action: "CREATE", user: null });
        break;
      case "UPDATE":
        setModalState({ action: "UPDATE", user: user });
        break;
      case "CHANGE_PASSWORD":
        setModalState({ action: "CHANGE_PASSWORD", user: user });
        break;
      case "DISABLE":
        setModalState({ action: "DISABLE", user: user });
        break;
      case "ENABLE":
        setModalState({ action: "ENABLE", user: user });
        break;
      case "FILTER":
        setModalState({ action: "FILTER", user: null });
        break;
      default:
        throw new Error(`Se recibió una acción no valida: ${action}`);
    }
  };

  const onClose = () => {
    setModalState({ action: null, user: null });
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

  const { enableUser, isEnabling } = useEnableUserMutation(onClose);
  const { disableUser, isDisabling } = useDisableUserMutation(onClose);

  const onEnable = async () => {
    if (!modalState.user) return;
    enableUser(modalState.user.id);
  };
  const onDisable = async () => {
    if (!modalState.user) return;
    disableUser(modalState.user.id);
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
      {(modalState.action === "CREATE" || modalState.action === "UPDATE") && (
        <CreateUpdateUserFormDialog
          open
          onClose={onClose}
          userId={modalState.user?.id}
        />
      )}

      {modalState.action === "CHANGE_PASSWORD" && (
        <ResetPasswordFormDialog
          open={modalState.action === "CHANGE_PASSWORD"}
          onClose={onClose}
          userId={modalState.user!.id}
        />
      )}

      {modalState.action === "DISABLE" && (
        <ConfirmFormDialog
          title={`Deshabilitar usuario ${modalState.user?.firstName} ${modalState.user?.lastName}`}
          open={modalState.action === "DISABLE"}
          message="El usuario no tendrá acceso al sistema"
          color="warning"
          onClose={onClose}
          onConfirm={onDisable}
          isConfirming={isDisabling}
        />
      )}

      {modalState.action === "ENABLE" && (
        <ConfirmFormDialog
          title={`Habilitar usuario ${modalState.user?.firstName} ${modalState.user?.lastName}`}
          open={modalState.action === "ENABLE"}
          message="El usuario podrá acceder al sistema"
          onClose={onClose}
          onConfirm={onEnable}
          isConfirming={isEnabling}
        />
      )}

      {modalState.action === "FILTER" && (
        <UserFilterFormDrawer
          open={modalState.action === "FILTER"}
          onClose={onClose}
          roles={rolesData.data?.content || []}
        />
      )}
    </Fragment>
  );
};

export default UsersPage;
