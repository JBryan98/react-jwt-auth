import MoreVertIcon from "@mui/icons-material/MoreVert";
import { IconButton, Menu, MenuItem } from "@mui/material";
import React, { createContext, useContext, useState, type MouseEvent, type ReactNode } from "react";



interface MenuContextType {
  handleClose: () => void;
}

const MenuContext = createContext<MenuContextType | null>(null);

const useMenuContext = () => {
  const context = useContext(MenuContext);
  if (!context) {
    throw new Error("Los componentes de CellActionsMenu deben usarse dentro de CellActionsMenu");
  }
  return context;
};

interface Props {
  children: React.ReactNode;
}

export const CellActionsMenu = ({ children }: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  return (
    <MenuContext.Provider value={{ handleClose }}>
      <IconButton onClick={handleClick}>
        <MoreVertIcon />
      </IconButton>
      <Menu anchorEl={anchorEl} open={open} onClose={handleClose}>
        {children}
      </Menu>
    </MenuContext.Provider>
  );
};

// 3. Subcomponente ActionItem que maneja su propio cierre automáticamente
interface ActionItemProps {
  onClick: () => void;
  children: ReactNode;
}

CellActionsMenu.Item = ({ onClick, children }: ActionItemProps) => {
  const { handleClose } = useMenuContext();

  const handleClick = () => {
    onClick();      // Ejecuta la lógica de la acción (ej: abrir modal, eliminar, etc.)
    handleClose();  // Cierra el menú automáticamente de manera interna
  };

  return <MenuItem onClick={handleClick}>{children}</MenuItem>;
};