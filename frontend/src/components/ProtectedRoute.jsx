import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/authContextValue";

/**
 * Guards routes that require a signed-in user. Unauthenticated visitors are
 * sent to the sign-in page and returned to their original destination after.
 */
function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/signin" replace state={{ from: location.pathname }} />;
  }

  return children;
}

export default ProtectedRoute;
