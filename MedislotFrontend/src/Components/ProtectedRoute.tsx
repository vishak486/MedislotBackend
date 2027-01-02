import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "../redux/hooks";
import type { Role } from "../types/auth";

const ProtectedRoute = ({ role }: { role: Role }) => {
  const { user } = useAppSelector((state) => state.auth);

  // Not logged in
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Logged in, but this page is for another role
  if (user.role !== role) {
    if (user.role === "Admin") return <Navigate to="/admin" replace />;
    if (user.role === "Doctor") return <Navigate to="/doctor" replace />;
    return <Navigate to="/patient" replace />;
  }

  // Allowed: show the page inside
  return <Outlet />;
};

export default ProtectedRoute;