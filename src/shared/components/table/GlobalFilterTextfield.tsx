import { IconButton, InputAdornment, TextField, Tooltip } from "@mui/material";
import { useEffect, useState, type ChangeEvent } from "react";
import { useDebounce } from "../../hooks/useDebounce";
import SearchIcon from "@mui/icons-material/Search";
import ClearIcon from "@mui/icons-material/Clear";

interface Props {
  placeholder?: string;
  globalFilter: string;
  setGlobalFilter: (value: string) => void;
}

const GlobalFilterTextfield = ({
  placeholder = "Buscar...",
  globalFilter,
  setGlobalFilter,
}: Props) => {
  const [searchValue, setSearchValue] = useState<string>(globalFilter);
  const debouncedValue = useDebounce(searchValue, 500);
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  };

  const handleClear = () => {
    setSearchValue("");
  };

  useEffect(() => {
    if (debouncedValue.length >= 3 || debouncedValue.length === 0) {
      setGlobalFilter(debouncedValue);
    }
    setSearchValue(debouncedValue);
  }, [debouncedValue]);

  return (
    <TextField
      variant="outlined"
      placeholder={placeholder}
      value={searchValue}
      fullWidth
      size="small"
      onChange={handleChange}
      slotProps={{
        input: {
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon />
            </InputAdornment>
          ),
          endAdornment: (
            <>
              {searchValue && (
                <InputAdornment position="end">
                  <Tooltip title="Limpiar búsqueda" placement="top" arrow>
                    <IconButton onClick={handleClear}>
                      <ClearIcon />
                    </IconButton>
                  </Tooltip>
                </InputAdornment>
              )}
            </>
          ),
        },
      }}
    />
  );
};

export default GlobalFilterTextfield;
