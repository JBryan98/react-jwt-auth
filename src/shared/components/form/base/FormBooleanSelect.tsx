import {
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from "@mui/material";

export interface FormBooleanSelectProps {
  label: string;
  name?: string;
  value: string; // "true", "false" o ""
  onChange: (e: SelectChangeEvent) => void;
  onBlur?: () => void;
  inputRef?: React.Ref<any>;
  error?: boolean;
  helperText?: string;
  trueLabel?: string; // Opcional: para personalizar "Sí" / "No"
  falseLabel?: string;
  allowClear?: boolean; // Añade la opción de "Seleccione una opción" para permitir un valor vacío
  clearLabel?: string; // Etiqueta para la opción de "Seleccione una opción"
}

export const handleBooleanChange = (e: SelectChangeEvent) => {
  const value = e.target.value.toLowerCase();
  if (value === "true") return true;
  if (value === "false") return false;
  return null;
};

export const handleSelectValue = (value: boolean | undefined | null) => {
  if (value === true) return "true";
  if (value === false) return "false";
  return ""; // O undefined según prefieras para el estado vacío en MUI
};

const FormBooleanSelect = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  inputRef,
  error,
  helperText,
  trueLabel = "Sí",
  falseLabel = "No",
  allowClear = false,
  clearLabel = "Selecciona una opción",
}: FormBooleanSelectProps) => {
  return (
    <FormControl fullWidth error={error}>
      <InputLabel>{label}</InputLabel>
      <Select
        name={name}
        value={value}
        ref={inputRef}
        onChange={onChange}
        onBlur={onBlur}
        label={label}
      >
        {allowClear && (
          <MenuItem value="">
            <em>{clearLabel}</em>
          </MenuItem>
        )}
        <MenuItem value="true">{trueLabel}</MenuItem>
        <MenuItem value="false">{falseLabel}</MenuItem>
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};

export default FormBooleanSelect;
