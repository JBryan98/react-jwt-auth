import { Drawer } from "@mui/material";

interface Props {
  drawerWidth: number;
  children: React.ReactNode;
}

const DesktopDrawer = ({ drawerWidth, children }: Props) => {
  return (
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: "none", sm: "block" },
        "& .MuiDrawer-paper": {
          boxSizing: "border-box",
          width: drawerWidth,
        },
      }}
      open
    >
      {children}
    </Drawer>
  );
};

export default DesktopDrawer;
