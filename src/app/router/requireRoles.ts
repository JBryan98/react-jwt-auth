import { useAuthStore } from "../../features/auth/store/useAuthStore";

export const requireRoles = (requiredRoles: string[]) => {
  const { isAuthenticated, profile } = useAuthStore.getState();

  if (!isAuthenticated) {
    throw new Response("Usuario no autenticado", {
      status: 401,
      statusText: "Unauthorized",
    });
  }

  const userRoles = profile?.roles ?? [];
  const hasPermission = requiredRoles.some((role) => userRoles.includes(role));

  if (!hasPermission) {
    throw new Response("Acceso denegado", {
      status: 403,
      statusText: "Forbidden",
    });
  }
};
