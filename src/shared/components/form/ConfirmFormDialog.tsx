import {
  Alert,
  Button,
  DialogActions,
  DialogContent,
  type AlertColor,
} from "@mui/material";
import FormDialogContainer from "./FormDialogContainer";
import FormDialogHeader from "./FormDialogHeader";

interface Props {
  title: string;
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isConfirming: boolean;
  message?: string;
  color?: AlertColor;
  confirmButtonText?: string;
  cancelButtonText?: string;
}

const ConfirmFormDialog = ({
  title,
  isConfirming,
  open,
  onClose,
  onConfirm,
  message,
  color = "info",
  confirmButtonText = "Confirmar",
  cancelButtonText = "Cancelar",
}: Props) => {
  return (
    <FormDialogContainer onClose={onClose} open={open} maxWidth="md" fullWidth>
      <FormDialogHeader
        title={title}
        isSubmitting={isConfirming}
        onClose={onClose}
      />
      <DialogContent dividers>
        {message && <Alert severity={color}>{message}</Alert>}
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onClose}
          disabled={isConfirming}
          variant="contained"
          color="error"
        >
          {cancelButtonText}
        </Button>
        <Button
          onClick={onConfirm}
          disabled={isConfirming}
          variant="contained"
          color="primary"
        >
          {isConfirming ? "Confirmando..." : confirmButtonText}
        </Button>{" "}
      </DialogActions>
    </FormDialogContainer>
  );
};

export default ConfirmFormDialog;
