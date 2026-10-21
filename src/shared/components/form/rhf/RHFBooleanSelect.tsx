// src/shared/components/form/.../RHFBooleanSelect.tsx
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import FormBooleanSelect, {
  handleBooleanChange,
  handleSelectValue,
  type FormBooleanSelectProps,
} from "../base/FormBooleanSelect";

interface RHFBooleanSelectProps<TField extends FieldValues> extends Omit<
  FormBooleanSelectProps,
  "value" | "onChange" | "onBlur" | "error" | "helperText" | "inputRef"
> {
  control: Control<TField>;
  name: Path<TField>;
}

export const RHFBooleanSelect = <TField extends FieldValues>({
  control,
  name,
  ...props
}: RHFBooleanSelectProps<TField>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, onBlur, value, ref },
        formState: { errors },
      }) => (
        <FormBooleanSelect
          {...props}
          name={name}
          value={handleSelectValue(value as boolean | undefined)}
          inputRef={ref}
          onChange={(e) => onChange(handleBooleanChange(e))}
          onBlur={onBlur}
          error={!!errors[name]}
          helperText={errors[name]?.message as string}
        />
      )}
    />
  );
};

export default RHFBooleanSelect;
