import KeyIcon from "@mui/icons-material/Key";
import Logout from "@mui/icons-material/Logout";
import { ListItemText } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Tooltip from "@mui/material/Tooltip";
import { Fragment, useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../features/auth/store/useAuthStore";
import { authService } from "../../features/auth/services/AuthService";
import { ChangePasswordFormDialog } from "../../features/users";

const UserMenu = () => {
  const { profile, logout, isAuthenticated } = useAuthStore();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const handleClose = () => {
    setAnchorEl(null);
  };

  const [openChangePassword, setOpenChangePassword] = useState(false);

  const handleChangePasswordClick = () => {
    setOpenChangePassword(true);
    handleClose();
  };

  const handleChangePasswordClose = () => {
    setOpenChangePassword(false);
  };

  const getUserInitials = () => {
    if (isAuthenticated && profile) {
      const name = profile.firstName.split(" ")[0];
      return `${name.charAt(0)}`.toUpperCase();
    }
  };

  const handleLogout = () => {
    void authService.logout().catch((error: unknown) => {
      console.error("No se pudo cerrar la sesión en el backend.", error);
    });
    logout();
    navigate("/login", { replace: true });
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <Fragment>
      <Tooltip title="Account settings">
        <IconButton
          onClick={handleClick}
          size="small"
          sx={{ ml: 2 }}
          aria-controls={open ? "account-menu" : undefined}
          aria-haspopup="true"
          aria-expanded={open}
        >
          <Avatar sx={{ width: 32, height: 32 }}>{getUserInitials()}</Avatar>
        </IconButton>
      </Tooltip>
      <Menu
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        slotProps={{
          paper: {
            elevation: 0,
            sx: {
              overflow: "visible",
              filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
              mt: 1.5,
              "& .MuiAvatar-root": {
                width: 32,
                height: 32,
                ml: -0.5,
                mr: 1,
              },
              "&::before": {
                content: '""',
                display: "block",
                position: "absolute",
                top: 0,
                right: 14,
                width: 10,
                height: 10,
                bgcolor: "background.paper",
                transform: "translateY(-50%) rotate(45deg)",
                zIndex: 0,
              },
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        <MenuItem onClick={handleChangePasswordClick}>
          <ListItemIcon>
            <KeyIcon />
          </ListItemIcon>
          <ListItemText primary="Cambiar contraseña" />
        </MenuItem>
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <Logout fontSize="small" />
          </ListItemIcon>
          <ListItemText primary="Cerrar sesión" />
        </MenuItem>
      </Menu>
      <ChangePasswordFormDialog
        isAdmin={false}
        onClose={handleChangePasswordClose}
        userId={profile!.id}
        open={openChangePassword}
      />
    </Fragment>
  );
};

export default UserMenu;
