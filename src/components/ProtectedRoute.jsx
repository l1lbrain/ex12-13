import { Navigate } from 'react-router';
import { useSelector } from 'react-redux';

const ProtectedRoute = ({ children }) => {
  const username = useSelector((state) => state.auth.username);
  return username ? children : <Navigate to="/login" replace />;
};

export default ProtectedRoute;