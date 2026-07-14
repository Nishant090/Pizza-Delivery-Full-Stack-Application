import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../store/authSlice';

const Navbar = () => {

  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {

    await dispatch(logout()).unwrap();
    navigate('/login');
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 bg-neutral-900 text-white">
      <Link to="/" className="text-xl font-bold">
        🍕 PizzaHub
      </Link>

      <div className="flex items-center gap-4">
        {user ? (
          <>
            <Link to="/dashboard" className="hover:text-orange-400">
              Dashboard
            </Link>
            <Link to="/cart" className="hover:text-orange-400">
              Cart
            </Link>
            <span className="text-sm text-neutral-400">Hi, {user.username}</span>
            <button
              onClick={handleLogout}
              className="rounded bg-orange-500 px-3 py-1.5 text-sm font-medium hover:bg-orange-600"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-orange-400">
              Login
            </Link>
            <Link
              to="/register"
              className="rounded bg-orange-500 px-3 py-1.5 text-sm font-medium hover:bg-orange-600"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;