import Home from "@mui/icons-material/Home";
import GroupIcon from "@mui/icons-material/Group";

const sidebarItems = [
  {
    href: "/home",
    label: "Inicio",
    icon: Home,
    roles: ["ROLE_ADMIN", "ROLE_USER"],
  },
  {
    href: "/users",
    label: "Usuarios",
    icon: GroupIcon,
    roles: ["ROLE_ADMIN"],
  },
];

export const getUserSidebarItems = (userRoles: string[]) => {
  return sidebarItems.filter((item) =>
    item.roles.some((role) => userRoles.includes(role)),
  );
};
