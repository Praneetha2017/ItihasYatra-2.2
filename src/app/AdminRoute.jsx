import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function AdminRoute({ children }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/auth" />;
  if (user.role !== "admin") return <Navigate to="/user" />;

  return children;
}