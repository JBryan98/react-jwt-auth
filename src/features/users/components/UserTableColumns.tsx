import ContactEmergencyIcon from "@mui/icons-material/ContactEmergency";
import EditIcon from "@mui/icons-material/Edit";
import KeyIcon from "@mui/icons-material/Key";
import PersonOffIcon from "@mui/icons-material/PersonOff";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import { Chip, ListItemIcon, ListItemText } from "@mui/material";
import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { Fragment } from "react";
import { useNavigate } from "react-router-dom";
import { tblFeatures } from "../../../lib/tanstack/table/tableFeatures";
import { CellActionsMenu } from "../../../shared/components/table";
import type { ModalAction } from "../pages/UsersPage";
import type { User } from "../types/User";

const columnHelper = createColumnHelper<typeof tblFeatures, User>();

type UserTableActionsState = {
  handleTableActions: (action: ModalAction, user: User | null) => void;
};

export const UserTableColumns = (
  handleTableActions: UserTableActionsState["handleTableActions"],
): ColumnDef<typeof tblFeatures, User>[] =>
  columnHelper.columns([
    columnHelper.accessor("firstName", {
      header: "Nombres",
    }),
    columnHelper.accessor("lastName", {
      header: "Apellidos",
    }),
    columnHelper.accessor("username", {
      header: "Usuario",
    }),
    columnHelper.accessor("email", {
      header: "Correo",
    }),
    columnHelper.accessor("roles", {
      enableSorting: false,
      header: "Roles",
      cell: (info) => {
        const roles = info.getValue();
        return (
          <Fragment>
            {roles.map((role) => (
              <Chip
                key={role.id}
                label={role.name}
                size="small"
                color={role.name === "ROLE_ADMIN" ? "primary" : "default"}
                sx={{ mr: 0.5 }}
              />
            ))}
          </Fragment>
        );
      },
    }),
    columnHelper.accessor("enabled", {
      header: "Habilitado",
      cell: (info) => info.getValue() ? "Sí" : "No",
    }),
    columnHelper.display({
      id: "acciones",
      cell: (props) => {
        const navigate = useNavigate();
        const user = props.row.original;
        return (
          <CellActionsMenu>
            <CellActionsMenu.Item
              onClick={() => navigate(`/users/${props.row.id}`)}
            >
              <ListItemIcon>
                <ContactEmergencyIcon />
              </ListItemIcon>
              <ListItemText primary="Detalles" />
            </CellActionsMenu.Item>
            <CellActionsMenu.Item
              onClick={() => handleTableActions("UPDATE", user)}
            >
              <ListItemIcon>
                <EditIcon />
              </ListItemIcon>
              <ListItemText>Editar</ListItemText>
            </CellActionsMenu.Item>
            <CellActionsMenu.Item
              onClick={() => handleTableActions("CHANGE_PASSWORD", user)}
            >
              <ListItemIcon>
                <KeyIcon />
              </ListItemIcon>
              <ListItemText>Restablecer contraseña</ListItemText>
            </CellActionsMenu.Item>
            {user.enabled ? (
              <CellActionsMenu.Item
                onClick={() => handleTableActions("DISABLE", user)}
              >
                <ListItemIcon>
                  <PersonOffIcon />
                </ListItemIcon>
                <ListItemText>Deshabilitar</ListItemText>
              </CellActionsMenu.Item>
            ) : (
              <CellActionsMenu.Item
                onClick={() => handleTableActions("ENABLE", user)}
              >
                <ListItemIcon>
                  <VerifiedUserIcon />
                </ListItemIcon>
                <ListItemText>Habilitar</ListItemText>
              </CellActionsMenu.Item>
            )}
          </CellActionsMenu>
        );
      },
    }),
  ]);
