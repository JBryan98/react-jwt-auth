import { TextField, type TextFieldProps } from "@mui/material";

export interface FormTextFieldProps extends Omit<
  TextFieldProps,
  "error" | "helperText"
> {
  error?: boolean;
  helperText?: string;
}

const FormTextField = ({ error, helperText, ...props }: FormTextFieldProps) => {
  return (
    <TextField
      fullWidth
      variant="outlined"
      error={error}
      helperText={helperText}
      {...props}
    />
  );
};

export default FormTextField;
