import {
  type Control,
  Controller,
  type FieldValues,
  type Path,
} from "react-hook-form";
import FormTextField, { type FormTextFieldProps } from "../base/FormTextField";

interface Props<TField extends FieldValues> {
  control: Control<TField>;
  name: Path<TField>;
  label: string;
  textFieldProps?: FormTextFieldProps;
}

const RHFTextfield = <TField extends FieldValues>({
  label,
  name,
  control,
  textFieldProps,
}: Props<TField>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, onBlur, value, ref },
        formState: { errors },
      }) => (
        <FormTextField
          label={label}
          onChange={onChange}
          onBlur={onBlur}
          value={value ?? ""}
          inputRef={ref}
          error={!!errors[name]}
          helperText={(errors[name]?.message as string) ?? ""}
          {...textFieldProps}
        />
      )}
    />
  );
};

export default RHFTextfield;
