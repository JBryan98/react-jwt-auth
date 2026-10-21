import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import KeyIcon from "@mui/icons-material/Key";
import { Chip, ListItemIcon, ListItemText } from "@mui/material";
import { type ColumnDef, createColumnHelper } from "@tanstack/react-table";
import { Fragment } from "react";
import { tblFeatures } from "../../../lib/tanstack/table/tableFeatures";
import type { User } from "../types/User";
import { CellActionsMenu } from "../../../shared/components/table/CellActionsMenu";
import type { ModalAction } from "../pages/UsersPage";
import { useNavigate } from "react-router-dom";
import ContactEmergencyIcon from '@mui/icons-material/ContactEmergency';

const columnHelper = createColumnHelper<typeof tblFeatures, User>();

type UserTableActionsState = {
  handleTableActions: (action: ModalAction, id: number | null) => void;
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
    columnHelper.display({
      id: "acciones",
      cell: (props) => {
        const navigate = useNavigate();
        return (
        <CellActionsMenu>
          <CellActionsMenu.Item onClick={() => navigate(`/users/${props.row.id}`)}>
            <ListItemIcon>
              <ContactEmergencyIcon />
            </ListItemIcon>
            <ListItemText primary="Detalles"/>
          </CellActionsMenu.Item>
          <CellActionsMenu.Item
            onClick={() => handleTableActions("UPDATE", +props.row.id)}
          >
            <ListItemIcon>
              <EditIcon />
            </ListItemIcon>
            <ListItemText>Editar</ListItemText>
          </CellActionsMenu.Item>
          <CellActionsMenu.Item
            onClick={() =>
              handleTableActions("CHANGE_PASSWORD", +props.row.id)
            }
          >
            <ListItemIcon>
              <KeyIcon />
            </ListItemIcon>
            <ListItemText>Restablecer contraseña</ListItemText>
          </CellActionsMenu.Item>
          <CellActionsMenu.Item
            onClick={() => handleTableActions("DELETE", +props.row.id)}
          >
            <ListItemIcon>
              <DeleteIcon />
            </ListItemIcon>
            <ListItemText>Eliminar</ListItemText>
          </CellActionsMenu.Item>
        </CellActionsMenu>
      )},
    }),
  ]);
