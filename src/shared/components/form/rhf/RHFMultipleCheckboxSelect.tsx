import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";
import {
  FormMultipleCheckboxSelect,
  type FormMultipleCheckboxSelectProps,
} from "../base/FormMultipleCheckboxSelect";

interface Props<TData, TField extends FieldValues> extends Omit<
  FormMultipleCheckboxSelectProps<TData>,
  "value" | "onChange" | "onBlur" | "error" | "helperText"
> {
  control: Control<TField>;
  name: Path<TField>;
}

export const RHFMultipleCheckboxSelect = <TData, TField extends FieldValues>({
  control,
  name,
  ...props
}: Props<TData, TField>) => {
  return (
    <Controller
      control={control}
      name={name}
      render={({
        field: { onChange, onBlur, value },
        formState: { errors },
      }) => (
        <FormMultipleCheckboxSelect
          {...props}
          value={value ?? []}
          onChange={onChange}
          onBlur={onBlur}
          error={!!errors[name]}
          helperText={errors[name]?.message as string}
        />
      )}
    />
  );
};

export default RHFMultipleCheckboxSelect;
