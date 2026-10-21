import { Box } from "@mui/material";
import { NuqsAdapter } from "nuqs/adapters/react-router/v7";
import { Outlet } from "react-router-dom";
import { useDocumentTitle } from "../shared/hooks/useDocumentTitle";
import DrawerWrapper from "./navigation/DrawerWrapper";

const MainLayout = () => {
  
  useDocumentTitle();
  return (
    <NuqsAdapter defaultOptions={{ shallow: false }}>
      <Box sx={{ height: "100%" }}>
        <DrawerWrapper>
          <Outlet />
        </DrawerWrapper>
      </Box>
    </NuqsAdapter>
  );
};

export default MainLayout;
