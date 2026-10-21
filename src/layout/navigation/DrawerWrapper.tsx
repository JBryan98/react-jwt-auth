import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import Toolbar from "@mui/material/Toolbar";
import * as React from "react";
import { useAuthStore } from "../../features/auth/store/useAuthStore";
import DesktopDrawer from "./DesktopDrawer";
import MobileDrawer from "./MobileDrawer";
import TopAppBar from "./TopAppBar";
import DrawerContent from "./DrawerContent";
import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactNode;
}

export default function DrawerWrapper({ children }: Props) {
  const { profile, isAuthenticated } = useAuthStore();
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [isClosing, setIsClosing] = React.useState(false);
  const drawerWidth = 240;

  const handleDrawerClose = () => {
    setIsClosing(true);
    setMobileOpen(false);
  };

  const handleDrawerTransitionEnd = () => {
    setIsClosing(false);
  };

  const handleDrawerToggle = () => {
    if (!isClosing) {
      setMobileOpen(!mobileOpen);
    }
  };

  if (!isAuthenticated && !profile) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return (
    <Box sx={{ display: "flex", height: "100%" }}>
      <CssBaseline />
      <TopAppBar
        drawerWidth={drawerWidth}
        handleDrawerToggle={handleDrawerToggle}
      />
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        <MobileDrawer
          open={mobileOpen}
          drawerWidth={drawerWidth}
          handleDrawerTransitionEnd={handleDrawerTransitionEnd}
          onClose={handleDrawerClose}
        >
          <DrawerContent userRoles={profile!.roles} />
        </MobileDrawer>
        <DesktopDrawer drawerWidth={drawerWidth}>
          <DrawerContent userRoles={profile!.roles} />
        </DesktopDrawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0, // Arregla el problema de overflow, el componente AppTable no mostraba scroll horizontal cuando se reducia el ancho de la pantalla
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          backgroundColor: "#ECEFF1",
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
}
