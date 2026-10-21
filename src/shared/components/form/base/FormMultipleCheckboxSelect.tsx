import {
  FormControl,
  FormHelperText,
  InputLabel,
  ListItemText,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from "@mui/material";
import OutlinedInput from "@mui/material/OutlinedInput";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import CheckBoxIcon from "@mui/icons-material/CheckBox";

const ITEM_HEIGHT = 48;
const ITEM_PADDING_TOP = 8;
const MenuProps = {
  slotProps: {
    paper: {
      style: {
        maxHeight: ITEM_HEIGHT * 4.5 + ITEM_PADDING_TOP,
        width: 250,
      },
    },
  },
};

export interface FormMultipleCheckboxSelectProps<TData> {
  label: string;
  data: TData[];
  keyId: keyof TData;
  keyLabel: keyof TData;
  customLabelFn?: (item: TData) => string;
  value: (string | number)[];
  onChange: (event: SelectChangeEvent<unknown>) => void;
  onBlur?: () => void;
  error?: boolean;
  helperText?: string;
}

export const FormMultipleCheckboxSelect = <TData,>({
  label,
  data,
  keyId,
  keyLabel,
  customLabelFn,
  value = [],
  onChange,
  onBlur,
  error,
  helperText,
}: FormMultipleCheckboxSelectProps<TData>) => {
  const getMenuItemText = (item: TData): string => {
    if (customLabelFn) {
      return customLabelFn(item);
    }
    return item[keyLabel] as string;
  };

  return (
    <FormControl fullWidth error={error}>
      <InputLabel id="multiple-checkbox-label">{label}</InputLabel>
      <Select
        labelId="multiple-checkbox-label"
        id="multiple-checkbox"
        multiple
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        input={<OutlinedInput label={label} />}
        renderValue={(selected) => {
          const selectedItems = data.filter((item) =>
            (selected as (string | number)[]).includes(
              item[keyId] as string | number,
            ),
          );
          return selectedItems.map((item) => getMenuItemText(item)).join(", ");
        }}
        MenuProps={MenuProps}
      >
        {data.map((item) => {
          const itemId = item[keyId] as string | number;
          const isSelected = value.includes(itemId);
          const SelectionIcon = isSelected
            ? CheckBoxIcon
            : CheckBoxOutlineBlankIcon;

          return (
            <MenuItem key={String(itemId)} value={itemId}>
              <SelectionIcon
                fontSize="small"
                style={{
                  marginRight: 8,
                  padding: 9,
                  boxSizing: "content-box",
                }}
              />
              <ListItemText primary={getMenuItemText(item)} />
            </MenuItem>
          );
        })}
      </Select>
      {helperText && <FormHelperText>{helperText}</FormHelperText>}
    </FormControl>
  );
};
