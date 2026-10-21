import { Navigate } from "react-router-dom";
import { useAuthStore } from "../../features/auth/store/useAuthStore";

const RootRedirect = () => {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  return <Navigate to={isAuthenticated ? "/home" : "/login"} replace />;
};

export default RootRedirect;
