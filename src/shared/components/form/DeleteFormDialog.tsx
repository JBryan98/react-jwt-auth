import {
  Alert,
  Button,
  DialogActions,
  DialogContent
} from "@mui/material";
import FormDialogContainer from "./FormDialogContainer";
import FormDialogHeader from "./FormDialogHeader";

interface Props {
  title: string;
  open: boolean;
  onClose: () => void;
  onDelete: () => void;
  isDeleting: boolean;
}

const DeleteFormDialog = ({
  title,
  isDeleting,
  open,
  onClose,
  onDelete,
}: Props) => {
  return (
    <FormDialogContainer onClose={onClose} open={open} maxWidth="md" fullWidth>
      <FormDialogHeader
        title={title}
        isSubmitting={isDeleting}
        onClose={onClose}
      />
      <DialogContent dividers>
        <Alert severity="warning">
          ¿Estás seguro de que deseas eliminar este registro? Recuerda, esta
          acción no se puede deshacer.
        </Alert>
      </DialogContent>
      <DialogActions>
        <Button
          onClick={onClose}
          disabled={isDeleting}
          variant="contained"
          color="error"
        >
          Cancelar
        </Button>
        <Button
          onClick={onDelete}
          disabled={isDeleting}
          variant="contained"
          color="primary"
        >
          {isDeleting ? "Eliminando..." : "Aceptar"}
        </Button>
      </DialogActions>
    </FormDialogContainer>
  );
};

export default DeleteFormDialog;
