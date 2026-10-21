import { DialogTitle, IconButton, styled } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { Fragment } from "react/jsx-runtime";

interface Props {
  title: string;
  onClose: () => void;
  isSubmitting: boolean;
}

const FormDialogHeader = ({ title, onClose, isSubmitting }: Props) => {
  const DialogFormTitle = styled(DialogTitle)(({ theme }) => ({
    fontSize: theme.typography.h2.fontSize,
  }));
  return (
    <Fragment>
      <DialogFormTitle>{title}</DialogFormTitle>
      <IconButton
        onClick={onClose}
        disabled={isSubmitting}
        sx={(theme) => ({
          position: "absolute",
          right: 8,
          top: 8,
          color: theme.palette.grey[500],
        })}
      >
        <CloseIcon />
      </IconButton>
    </Fragment>
  );
};

export default FormDialogHeader;
