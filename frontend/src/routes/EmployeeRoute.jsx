import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
function EmployeeRoute({ children }) {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== "employee") {
    return <Navigate to="/admin" />;
  }

  return children;
}

export default EmployeeRoute;