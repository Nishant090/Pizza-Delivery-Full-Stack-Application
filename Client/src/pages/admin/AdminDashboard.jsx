import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { adminLogout } from '../../store/adminAuthSlice';

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(adminLogout()).unwrap();
    navigate('/admin/login');
  };

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button onClick={handleLogout} className="rounded bg-red-500 px-4 py-2 text-white hover:bg-red-600">
          Logout
        </button>
      </div>
      <div className="flex gap-4">
        <Link to="/admin/inventory" className="rounded bg-orange-500 px-6 py-3 text-white hover:bg-orange-600">
          Manage Inventory
        </Link>
        <Link to="/admin/orders" className="rounded bg-orange-500 px-6 py-3 text-white hover:bg-orange-600">
          Manage Orders
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;