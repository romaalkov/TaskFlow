import { Navigate } from "react-router-dom";
import LoadingState from "./LoadingState.jsx";
export default function ProtectedRoute({ user, loading, children }) {
  if (loading) return <LoadingState />;
  return user ? children : <Navigate to="/login" replace />;
}
