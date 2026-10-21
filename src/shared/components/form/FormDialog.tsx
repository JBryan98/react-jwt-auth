import {
  Alert,
  Box,
  Button,
  DialogActions,
  DialogContent,
  DialogContentText,
  Skeleton
} from "@mui/material";
import React from "react";
import FormDialogContainer from "./FormDialogContainer";
import FormDialogHeader from "./FormDialogHeader";

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  formId: string;
  onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
  formFields: React.ReactNode;

  // Carga asíncrona y envío de datos
  isLoading?: boolean; // Para GET de edición (fetch inicial)
  isSubmitting?: boolean; // Para PUT/POST (envío HTTP)
  isError?: boolean; // Para mostrar errores de carga o envío
  errorMessage?: string; // Mensaje de error a mostrar en caso de isError

  // Propiedades opcionales con valores por defecto
  autoComplete?: "on" | "off";
  cancelButtonText?: string;
  acceptButtonText?: string;
  gridSpacing?: number;
  maxWidth?: "xs" | "sm" | "md" | "lg" | "xl";
  fullWidth?: boolean;
  hideDialogActions?: boolean; // Para ocultar los botones de acción del diálogo
}

const FormDialog = ({
  open,
  onClose,
  title,
  description,
  formId,
  onSubmit,
  formFields,
  isLoading = false,
  isSubmitting = false,
  isError = false,
  errorMessage = "Hubo un error al cargar los datos.",
  autoComplete = "off",
  cancelButtonText = "Cancelar",
  acceptButtonText = "Aceptar",
  maxWidth = "md",
  fullWidth = true,
  hideDialogActions = false,
}: Props) => {
  const showDialogActions = !hideDialogActions && !isError;

  return (
    <FormDialogContainer
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
    >
      <FormDialogHeader
        title={title}
        onClose={onClose}
        isSubmitting={isSubmitting}
      />
      <DialogContent dividers>
        {description && (
          <DialogContentText sx={{ mb: 2, textAlign: "justify" }}>
            {description}
          </DialogContentText>
        )}

        {isLoading ? (
          <Box sx={{ py: 2 }}>
            <Skeleton variant="text" height={40} sx={{ mb: 1 }} />
            <Skeleton variant="rectangular" height={56} sx={{ mb: 2 }} />
            <Skeleton variant="rectangular" height={56} sx={{ mb: 2 }} />
            <Skeleton variant="rectangular" height={56} />
          </Box>
        ) : isError ? (
          <Alert severity="error">{errorMessage}</Alert>
        ) : (
          <form
            onSubmit={onSubmit}
            autoComplete={autoComplete}
            noValidate
            id={formId}
          >
            {formFields}
          </form>
        )}
      </DialogContent>
      {showDialogActions && (
        <DialogActions>
          <Button
            onClick={onClose}
            disabled={isSubmitting}
            variant="contained"
            color="error"
          >
            {cancelButtonText}
          </Button>
          <Button
            type="submit"
            form={formId}
            disabled={isLoading || isSubmitting}
            variant="contained"
            color="primary"
          >
            {acceptButtonText}
          </Button>
        </DialogActions>
      )}
    </FormDialogContainer>
  );
};

export default FormDialog;
