import {
  Box,
  Button,
  Divider,
  Drawer,
  Stack,
  type DrawerProps
} from "@mui/material";

import React from "react";
import FormDialogHeader from "./FormDialogHeader";

interface Props {
  open: boolean;
  formFields: React.ReactNode;
  onClose: () => void;
  onCleanFilters: () => void;
  title: string;
  formId: string;
  autoComplete?: "on" | "off";
  onSubmit: (event: React.SubmitEvent<HTMLFormElement>) => void;
}

const FilterDrawerForm = ({
  formFields,
  open,
  onClose,
  onCleanFilters,
  title,
  formId,
  onSubmit,
  autoComplete = "off",
}: Props) => {
  const handleClose: DrawerProps["onClose"] = (_, reason) => {
    // Evita que el drawer se cierre al hacer clic fuera o presionar Escape
    if (reason === "backdropClick" || reason === "escapeKeyDown") {
      return;
    }
    onClose();
  };

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={handleClose}
      disableRestoreFocus
      sx={{
        "& .MuiDrawer-paper": {
          width: {
            xs: "100%",
            sm: 400,
            md: 700,
          },
        },
      }}
    >
      <Stack direction="column">
        <FormDialogHeader title={title} onClose={onClose} isSubmitting={false} />
        <Divider />
        <Box
          sx={{
            px: 3,
            py: 2,
          }}
          component="form"
          onSubmit={onSubmit}
          autoComplete={autoComplete}
          noValidate
          id={formId}
        >
          {formFields}
        </Box>
        <Divider/>
        <Stack
          spacing={1}
          direction="row"
          sx={{ p: 1, mt: 1, justifyContent: "flex-end" }}
        >
          <Button
            type="submit"
            form={formId}
            variant="contained"
            color="primary"
          >
            Filtrar
          </Button>
          <Button
            onClick={onCleanFilters}
            variant="contained"
            color="secondary"
          >
            Limpiar
          </Button>
          <Button onClick={onClose} variant="contained" color="error">
            Cancelar
          </Button>
        </Stack>
      </Stack>
    </Drawer>
  );
};

export default FilterDrawerForm;
