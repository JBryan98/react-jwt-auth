import { Drawer } from "@mui/material";
import React from "react";

interface Props {
  open: boolean;
  drawerWidth: number;
  handleDrawerTransitionEnd: () => void;
  onClose: () => void;
  children: React.ReactNode;
}

const MobileDrawer = ({
  open,
  drawerWidth,
  handleDrawerTransitionEnd,
  onClose,
  children,
}: Props) => {
  return (
    <Drawer
      variant="temporary"
      open={open}
      onTransitionEnd={handleDrawerTransitionEnd}
      onClose={onClose}
      sx={{
        display: { xs: "block", sm: "none" },
        "& .MuiDrawer-paper": {
          boxSizing: "border-box",
          width: drawerWidth,
        },
      }}
      slotProps={{
        root: {
          keepMounted: true, // Better open performance on mobile.
        },
      }}
    >
      {children}
    </Drawer>
  );
};

export default MobileDrawer;
