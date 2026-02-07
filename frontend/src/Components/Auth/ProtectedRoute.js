import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  const token = sessionStorage.getItem("token");

  // ⏳ Wait until auth state is loaded
  if (loading) return null;

  // 🔒 If no user OR no token → redirect to login
  if (!user || !token) {
    return <Navigate to="/login" replace />;
  }

  // ✅ Authorized
  return children;
};

export default ProtectedRoute;
