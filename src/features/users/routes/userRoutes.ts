import UsersPage from "../pages/UsersPage";
import UserDetailsPage from "../pages/UserDetailsPage";
import type { RouteObject } from "react-router-dom";
import { userLoader } from "../loader/userLoader";
import type { User } from "../types/User";

export const userRoutes: RouteObject = {
  path: "users",
  handle: {
    breadcrumb: "Usuarios",
    title: "Usuarios",
  },
  children: [
    {
      index: true,
      handle: { roles: ["ROLE_ADMIN"] },
      Component: UsersPage,
    },
    {
      path: ":userId",
      loader: userLoader,
      handle: {
        title: "Detalles de usuario",
        breadcrumb: (data: User | undefined) => data?.fullName,
        roles: ["ROLE_ADMIN"],
      },
      Component: UserDetailsPage,
    },
  ],
};
