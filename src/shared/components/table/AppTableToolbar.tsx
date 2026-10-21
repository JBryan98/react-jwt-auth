import { Box, Toolbar } from "@mui/material";
import GlobalFilterTextfield from "./GlobalFilterTextfield";

interface Props {
  tableActions: React.ReactNode;
  globalFilterPlaceholder?: string;
  globalFilter: string;
  setGlobalFilter: (value: string) => void;
}

const AppTableToolbar = ({
  tableActions,
  globalFilterPlaceholder,
  globalFilter,
  setGlobalFilter,
}: Props) => {
  return (
    <Toolbar
      sx={{
        pl: { sm: 2 },
        pr: { xs: 1, sm: 1 },
        flexWrap: {
          xs: "wrap",
          sm: "nowrap",
        },
        gap: 1
      }}
    >
      <Box sx={{ flex: "1 1 100%" }}>{tableActions}</Box>
      <GlobalFilterTextfield
        placeholder={globalFilterPlaceholder}
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
      />
    </Toolbar>
  );
};

export default AppTableToolbar;
