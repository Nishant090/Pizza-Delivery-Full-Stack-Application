import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const AdminRoute = ({ children }) => {
  const { admin, loading } = useSelector((state) => state.adminAuth);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!admin) return <Navigate to="/admin/login" replace />;

  return children;
};

export default AdminRoute;