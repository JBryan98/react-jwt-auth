import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "../../features/auth/store/useAuthStore";

/**
 * Componente que protege las rutas que requieren autenticación. Si el usuario no está autenticado, se redirige al login.
 */
const ProtectedRoute = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const location = useLocation();
  if (!isAuthenticated) {
    const returnUrl = location.pathname + location.search + location.hash;
    return (
      <Navigate
        to={`/login?returnUrl=${encodeURIComponent(returnUrl)}`}
        replace
      />
    );
  }
  return <Outlet />;
};

export default ProtectedRoute;
