import { Navigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

export default function RoleGuard({ children, allowedRoles }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;

  const hasPermission = user.roles?.some((r) => allowedRoles.includes(r));
  if (!hasPermission) return <Navigate to="/user/profile" replace />;

  return children;
}
