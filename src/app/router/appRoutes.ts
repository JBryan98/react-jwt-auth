import { createBrowserRouter } from "react-router-dom";
import LoginPage from "../../features/auth/pages/LoginPage";
import HomePage from "../../features/home/pages/HomePage";
import { userRoutes } from "../../features/users/routes/userRoutes";
import MainLayout from "../../layout/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import { RoleGuard } from "./RoleGuard";
import RootRedirect from "./RootRedirect";
import MainLayoutSkeletonFallback from "../../layout/MainLayoutSkeletonFallback";
import ErrorBoundary from "../../shared/errors/ErrorBoundary";
import PageHeaderLayout from "../../layout/PageHeaderLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootRedirect,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
  {
    Component: ProtectedRoute,
    children: [
      {
        Component: MainLayout,
        children: [
          {
            Component: RoleGuard,
            handle: {
              breadcrumb: "Inicio",
            },
            children: [
              {
                HydrateFallback: MainLayoutSkeletonFallback, // Skeleton de carga mientras se hidrata el layout principal
                ErrorBoundary: ErrorBoundary,
                children: [
                  {
                    index: true,
                    path: "home",
                    handle: {
                      title: "Inicio",
                    },
                    Component: HomePage,
                  },
                  {
                    Component: PageHeaderLayout,
                    children: [{ ...userRoutes }],
                    // Rutas adicionales para otros features pueden agregarse aquí
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);
