import { Dialog, type DialogProps } from "@mui/material";
import React from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  maxWidth?: DialogProps["maxWidth"];
  fullWidth?: DialogProps["fullWidth"];
  children: React.ReactNode;
}

const FormDialogContainer = ({
  open,
  onClose,
  maxWidth = "md",
  fullWidth = true,
  children,
}: Props) => {
  const handleClose: DialogProps["onClose"] = (_, reason) => {
    // Evita que el diálogo se cierre al hacer clic fuera o presionar Escape
    if (reason === "backdropClick" || reason === "escapeKeyDown") {
      return;
    }
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      disableRestoreFocus
    >
      {children}
    </Dialog>
  );
};

export default FormDialogContainer;
