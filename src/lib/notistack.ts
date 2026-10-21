import { useSnackbar } from "notistack";

type SnackbarVariant = "default" | "error" | "success" | "warning" | "info";

export const useNotification = (
  autoHideDuration: number = 5000,
  vertical: "top" | "bottom" = "top",
  horizontal: "left" | "center" | "right" = "center",
) => {
  const { enqueueSnackbar, closeSnackbar } = useSnackbar();
  const notify = (message: string, variant: SnackbarVariant = "default") => {
    enqueueSnackbar(message, {
      variant: variant,
      autoHideDuration: autoHideDuration,
      preventDuplicate: true,
      anchorOrigin: {
        vertical: vertical,
        horizontal: horizontal,
      },
    });
  };

  return {
    showSuccess: (message: string) => notify(message, "success"),
    showError: (message: string) => notify(message, "error"),
    showInfo: (message: string) => notify(message, "info"),
    showWarning: (message: string) => notify(message, "warning"),
    closeNotification: closeSnackbar,
  };
};
