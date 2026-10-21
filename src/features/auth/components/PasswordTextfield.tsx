import { useState } from "react";
import type { Control, FieldValues, Path } from "react-hook-form";
import RHFTextfield from "../../../shared/components/form/rhf/RHFTextfield";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import KeyIcon from "@mui/icons-material/Key";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

interface Props<TField extends FieldValues> {
  control: Control<TField>;
  label: string;
  name: Path<TField>;
}

const PasswordTextfield = <TField extends FieldValues>({
  control,
  label,
  name,
}: Props<TField>) => {
  const [showPassword, setShowPassword] = useState<boolean>(false);

  return (
    <RHFTextfield
      control={control}
      label={label}
      name={name}
      textFieldProps={{
        type: showPassword ? "text" : "password",
        slotProps: {
          input: {
            startAdornment: (
              <InputAdornment position="start">
                <KeyIcon />
              </InputAdornment>
            ),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
                </IconButton>
              </InputAdornment>
            ),
          },
        },
      }}
    />
  );
};

export default PasswordTextfield;
