import {
  Divider,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  styled,
  Toolbar,
  Typography,
  type ListItemButtonProps,
} from "@mui/material";
import type { ElementType } from "react";
import { NavLink } from "react-router-dom";
import { getUserSidebarItems } from "./sidebarItems";

type DrawerLinkProps = {
  component: ElementType;
  to: string;
} & ListItemButtonProps;

const DrawerLink = styled(ListItemButton)<DrawerLinkProps>(({ theme }) => ({
  "&.active": {
    backgroundColor: theme.palette.action.selected,
    color: theme.palette.primary.main,
    borderLeft: `4px solid ${theme.palette.primary.main}`,
    "& .MuiListItemIcon-root": {
      color: theme.palette.primary.main,
    },
  },
}));

interface Props {
  userRoles: string[];
}

const DrawerContent = ({ userRoles }: Props) => {
  const sidebarItems = getUserSidebarItems(userRoles);
  return (
    <div>
      <Toolbar>
        <Typography variant="h2">LOGO</Typography>
      </Toolbar>
      <Divider />
      <List>
        {sidebarItems.map((item, idx) => (
          <DrawerLink component={NavLink} key={idx} to={item.href}>
            <ListItemIcon>
              <item.icon />
            </ListItemIcon>
            <ListItemText primary={item.label} />
          </DrawerLink>
        ))}
      </List>
    </div>
  );
};

export default DrawerContent;
