import { CssBaseline, ThemeProvider } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SnackbarProvider } from "notistack";
import theme from "../../lib/mui-theme";
import { queryConfig } from "../../lib/tanstack/query/queryConfig";

const AppProviders = ({ children }: { children: React.ReactNode }) => {
  const queryClient = new QueryClient(queryConfig);
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <SnackbarProvider>{children}</SnackbarProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
};

export default AppProviders;
