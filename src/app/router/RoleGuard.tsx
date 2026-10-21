// src/app/router/RoleGuard.tsx
import { Outlet, useMatches } from "react-router-dom";
import { useAuthStore } from "../../features/auth/store/useAuthStore";
import Error403 from "../../shared/errors/Error403";

interface RouteMatchHandle {
  handle?: {
    roles?: string[];
  };
}

export const RoleGuard = () => {
  const matches = useMatches() as RouteMatchHandle[];
  const profile = useAuthStore((state) => state.profile);
  // 1. Obtener la ruta exacta a la que intenta acceder el usuario (leaf match)
  const currentMatch = matches[matches.length - 1];
  const requiredRoles = currentMatch?.handle?.roles;

  // 2. Si la ruta activa requiere roles específicos, validamos
  if (requiredRoles && requiredRoles.length > 0) {
    const userRoles = profile?.roles || [];
    const hasPermission = requiredRoles.some((role) =>
      userRoles.includes(role),
    );

    if (!hasPermission) {
      // Si está autenticado pero no tiene el rol -> Pagina de no autorizado
      // return <Navigate to="/unauthorized" replace />;
      return <Error403 />;
    }
  }

  // 3. Si no requiere roles o si cumple con el permiso -> permite el paso
  return <Outlet />;
};
