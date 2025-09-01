import { Navigate, Outlet } from "react-router-dom";
import { getUserRole } from "../utils/auth";

interface Props {
  allowedRoles: string[];
}

const ProtectedRoute = ({ allowedRoles }: Props) => {
  const role = getUserRole();

  if (!role) return <Navigate to="/403" replace />;
  return allowedRoles.includes(role) ? <Outlet /> : <Navigate to="/403" replace />;
};

export default ProtectedRoute;