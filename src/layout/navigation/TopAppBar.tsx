import { AppBar, IconButton, Toolbar, Typography } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import UserMenu from "./UserMenu";

interface Props {
  drawerWidth: number;
  handleDrawerToggle: () => void;
}

const TopAppBar = ({ drawerWidth, handleDrawerToggle }: Props) => {
  return (
    <AppBar
      position="fixed"
      sx={{
        width: { sm: `calc(100% - ${drawerWidth}px)` },
        ml: { sm: `${drawerWidth}px` },
      }}
    >
      <Toolbar>
        <IconButton
          color="inherit"
          aria-label="open drawer"
          edge="start"
          onClick={handleDrawerToggle}
          sx={{ mr: 2, display: { sm: "none" } }}
        >
          <MenuIcon />
        </IconButton>
        <Typography
          variant="h2"
          noWrap
          component="div"
          sx={{ flex: "1 1 100%" }}
        >
          Sistema de Gestión
        </Typography>
        <UserMenu />
      </Toolbar>
    </AppBar>
  );
};

export default TopAppBar;
